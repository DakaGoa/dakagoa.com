cmake_minimum_required(VERSION 3.22)
project(DakaGoaSite LANGUAGES CXX)

# The checks for the dakagoa.com website. Plain C++17 and Python, no JUCE.
#
#   cmake -S . -B build -DGOASYNTH_SRC=../GoaSynth
#   cmake --build build --config Release
#   ctest --test-dir build -C Release --output-on-failure
#
# DocsCheck compares the site's claims with the plugin's source, so it needs a
# checkout of the GoaSynth repository (https://github.com/DakaGoa/GoaSynth).
enable_testing()

set(GOASYNTH_SRC "${CMAKE_CURRENT_SOURCE_DIR}/../GoaSynth" CACHE PATH
    "Checkout of the GoaSynth plugin repository (DocsCheck reads its Source/ folder)")
get_filename_component(GOASYNTH_SRC "${GOASYNTH_SRC}" ABSOLUTE BASE_DIR "${CMAKE_CURRENT_SOURCE_DIR}")
if (NOT EXISTS "${GOASYNTH_SRC}/Source/Presets.h")
    message(FATAL_ERROR "GOASYNTH_SRC=${GOASYNTH_SRC} is not a GoaSynth checkout (no Source/Presets.h)")
endif()
set(DOCS "${CMAKE_CURRENT_SOURCE_DIR}/docs")

function(site_check name)
    add_executable(${name} tests/${name}.cpp)
    set_target_properties(${name} PROPERTIES CXX_STANDARD 17 CXX_STANDARD_REQUIRED ON)
    target_compile_definitions(${name} PRIVATE GOA_DOCS_DIR="${DOCS}" GOA_REPO_ROOT="${GOASYNTH_SRC}")
endfunction()

# Leak guard: docs/ IS the website, so nothing secret may live there.
site_check(PublishCheck)
add_test(NAME PublishCheck COMMAND PublishCheck "${DOCS}")
site_check(PublishCheckTest)
add_test(NAME PublishCheckTest COMMAND PublishCheckTest)

# Drift guard: the site's facts must still match the plugin's source.
site_check(DocsCheck)
add_test(NAME DocsCheck COMMAND DocsCheck "${DOCS}" "${GOASYNTH_SRC}")
site_check(DocsCheckTest)
add_test(NAME DocsCheckTest COMMAND DocsCheckTest)

# Generated files must match their sources (offline).
add_test(NAME ChangelogCheck COMMAND python tools/make-changelog.py --check
         WORKING_DIRECTORY ${CMAKE_CURRENT_SOURCE_DIR})
add_test(NAME SiteIndexCheck COMMAND python tools/make-site-index.py --check
         WORKING_DIRECTORY ${CMAKE_CURRENT_SOURCE_DIR})
add_test(NAME GAcidBaseFeedCheck COMMAND python tools/make-gacidbase-feed.py --check
         WORKING_DIRECTORY ${CMAKE_CURRENT_SOURCE_DIR})
add_test(NAME PythonTests COMMAND python -m unittest discover -s tests -p "test_*.py"
         WORKING_DIRECTORY ${CMAKE_CURRENT_SOURCE_DIR})
