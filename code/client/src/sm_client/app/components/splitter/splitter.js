// LINT_TAG 265A232C4CB28D0A3EF0865F51B2DA985E17643CED3560EDD292D6601CA69992
'use strict';

import splitterComponent from './splitter.component';
import paneComponent from './pane.component';

let tipSplitter = angular.module('tipSplitter', [])
    .directive('tipSplitter', splitterComponent)
    .directive('tipPane', paneComponent);

function observeSizeChange(splitter, firstPane, secondPane, splitterGenericName) {
    const splitterElement = document.getElementById(splitterGenericName);
    const observerConfig = { "childList": true, "subtree": true };
    const observer = new MutationObserver(() => {
        splitter.css("height", Math.max(firstPane[0].getBoundingClientRect().height, secondPane[0].getBoundingClientRect().height));
    });

    observer.observe(splitterElement, observerConfig);
}

export function hideFirstPane(splitterGenericName) {
    let splitter = document.getElementById(splitterGenericName) && angular.element(document.getElementById(splitterGenericName));
    let firstPane = document.getElementById(splitterGenericName + "_pane_0") && angular.element(document.getElementById(splitterGenericName + "_pane_0"));
    let secondPane = document.getElementById(splitterGenericName + "_pane_1") && angular.element(document.getElementById(splitterGenericName + "_pane_1"));
    let splitHandler = document.getElementById(splitterGenericName + "_split_handler") && angular.element(document.getElementById(splitterGenericName + "_split_handler"));
    if (firstPane && secondPane && splitHandler) {
        if (splitter[0].getAttribute("orientation") == "vertical") {
            firstPane.css("height", "0");
            firstPane.css("display", "none");
            let splitHandlerheight = splitHandler[0].getBoundingClientRect().height;
            if (splitHandlerheight > 0) {
                splitHandler[0].setAttribute("height", splitHandlerheight);
            }
            splitHandler.css("height", "0");
            splitHandler.css("display", "none");
            secondPane.css("top", "0");
        } else {
            firstPane.css("width", "0");
            firstPane.css("display", "none");
            let splitHandlerWidth = splitHandler[0].getBoundingClientRect().width;
            if (splitHandlerWidth > 0) {
                splitHandler[0].setAttribute("width", splitHandlerWidth);
            }
            splitHandler.css("width", "0");
            splitHandler.css("display", "none");
            secondPane.css("left", "0");
            splitter.css("height", Math.max(firstPane[0].getBoundingClientRect().height, secondPane[0].getBoundingClientRect().height));
        }
    } else {
        let splitter = document.getElementById(splitterGenericName);
        if (splitter) {
            splitter.setAttribute("hideFirstPane", "true");
        }
    }
}

export function showFirstPane(splitterGenericName) {
    let splitter = angular.element(document.getElementById(splitterGenericName));
    let firstPane = angular.element(document.getElementById(splitterGenericName + "_pane_0"));
    let secondPane = angular.element(document.getElementById(splitterGenericName + "_pane_1"));
    let splitHandler = angular.element(document.getElementById(splitterGenericName + "_split_handler"));
    let vm = splitter.scope().vm;
    vm.getSplitterSettings(splitterGenericName)
        .then(data => {
            let size = "20%";
            if (data.message) {
                console.log(data);
            } else {
                let ldata = JSON.parse(data.ldata);
                if (ldata) {
                    size = ldata.size;
                }
            }
            if (splitter[0].getAttribute("orientation") == "vertical") {
                firstPane.css("height", size);
                firstPane.css("display", "");
                size = firstPane[0].getBoundingClientRect().height;
                let handlerHeight = splitHandler[0].getAttribute("height");
                handlerHeight = Number(handlerHeight);
                if (isNaN(handlerHeight) || handlerHeight == 0) {
                    handlerHeight = 10;
                }
                splitHandler.css("top", size);
                splitHandler.css("display", "");
                splitHandler.css("height", handlerHeight);
                size += handlerHeight;
                secondPane.css("top", size);
            } else {
                firstPane.css("width", size);
                firstPane.css("display", "");
                size = firstPane[0].getBoundingClientRect().width;
                let handlerWidth = splitHandler[0].getAttribute("width");
                handlerWidth = Number(handlerWidth);
                if (isNaN(handlerWidth) || handlerWidth == 0) {
                    handlerWidth = 10;
                }
                splitHandler.css("left", size);
                splitHandler.css("display", "");
                splitHandler.css("width", handlerWidth);
                size += handlerWidth;
                secondPane.css("left", size);

                splitter.css("height", Math.max(firstPane[0].getBoundingClientRect().height, secondPane[0].getBoundingClientRect().height));

                observeSizeChange(splitter, firstPane, secondPane, splitterGenericName);

                //Refresh the grid in left/right pane using this function to adjut autowidth
                if (vm.refreshLeftPane) {
                    vm.refreshLeftPane();
                }
            }
        });
}

export default tipSplitter;
