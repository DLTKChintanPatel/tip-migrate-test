// LINT_TAG 3A324601A73E0D28C6FDD380E8D7DB3FC4EDBF8E5CEA8581706E2264EE2AEDA9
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

export function hideSecondPane(splitterGenericName) {
    let splitter = document.getElementById(splitterGenericName) && angular.element(document.getElementById(splitterGenericName));
    let firstPane = document.getElementById(splitterGenericName + "_pane_0") && angular.element(document.getElementById(splitterGenericName + "_pane_0"));
    let secondPane = document.getElementById(splitterGenericName + "_pane_1") && angular.element(document.getElementById(splitterGenericName + "_pane_1"));
    let splitHandler = document.getElementById(splitterGenericName + "_split_handler") && angular.element(document.getElementById(splitterGenericName + "_split_handler"));
    if (firstPane && secondPane && splitHandler) {
        if (splitter[0].getAttribute("orientation") == "vertical") {
            let firstPaneSize = Number(firstPane[0].getBoundingClientRect().height) + Number(secondPane[0].getBoundingClientRect().height);
            // secondPane.css("height", "0");
            secondPane.css("display", "none");
            let splitHandlerheight = splitHandler[0].getBoundingClientRect().height;
            if (splitHandlerheight > 0) {
                splitHandler[0].setAttribute("height", splitHandlerheight);
            }
            splitHandler.css("height", "0");
            splitHandler.css("display", "none");
            firstPane.css("height", firstPaneSize);
            firstPane.css("bottom", "0");
        } else {
            let firstPaneSize = Number(firstPane[0].getBoundingClientRect().width) + Number(secondPane[0].getBoundingClientRect().width);
            // secondPane.css("width", "0");
            secondPane.css("display", "none");
            let splitHandlerWidth = splitHandler[0].getBoundingClientRect().width;
            if (splitHandlerWidth > 0) {
                splitHandler[0].setAttribute("width", splitHandlerWidth);
            }
            splitHandler.css("width", "0");
            splitHandler.css("display", "none");
            firstPane.css("width", firstPaneSize);
            firstPane.css("right", "0");
            splitter.css("height", Math.max(firstPane[0].getBoundingClientRect().height, secondPane[0].getBoundingClientRect().height));
        }
        let splitterDom = document.getElementById(splitterGenericName);
        if (splitterDom) {
            splitterDom.setAttribute("secondPaneHidden", "true");
        }
    } else {
        let splitter = document.getElementById(splitterGenericName);
        if (splitter) {
            splitter.setAttribute("hideSecondPane", "true");
        }
    }
}

export function showSecondPane(splitterGenericName) {
    let splitter = angular.element(document.getElementById(splitterGenericName));
    let firstPane = angular.element(document.getElementById(splitterGenericName + "_pane_0"));
    let secondPane = angular.element(document.getElementById(splitterGenericName + "_pane_1"));
    let splitHandler = angular.element(document.getElementById(splitterGenericName + "_split_handler"));
    let vm = splitter.scope().vm;
    vm.getSplitterSettings(splitterGenericName)
        .then(data => {
            let size = "80%";
            let firstPaneSize = "20%";
            if (data.message) {
                console.log(data);
            } else {
                let ldata = JSON.parse(data.ldata);
                if (ldata) {
                    if (ldata.secondPaneSize) {
                        size = ldata.secondPaneSize;
                    }
                    if (ldata.size) {
                        firstPaneSize = ldata.size;
                    }
                }
            }
            if (splitter[0].getAttribute("orientation") == "vertical") {
                // secondPane.css("height", size);
                secondPane.css("display", "");
                size = secondPane[0].getBoundingClientRect().height;
                let handlerHeight = splitHandler[0].getAttribute("height");
                handlerHeight = Number(handlerHeight);
                if (isNaN(handlerHeight) || handlerHeight == 0) {
                    handlerHeight = 10;
                }
                splitHandler.css("bottom", size);
                splitHandler.css("display", "");
                splitHandler.css("height", handlerHeight);
                size += handlerHeight;
                firstPane.css("height", firstPaneSize);
                firstPane.css("bottom", size);
            } else {
                // secondPane.css("width", size+firstPaneSize);
                secondPane.css("display", "");
                size = secondPane[0].getBoundingClientRect().width;
                let handlerWidth = splitHandler[0].getAttribute("width");
                handlerWidth = Number(handlerWidth);
                if (isNaN(handlerWidth) || handlerWidth == 0) {
                    handlerWidth = 10;
                }
                splitHandler.css("right", size);
                splitHandler.css("display", "");
                splitHandler.css("width", handlerWidth);
                size += handlerWidth;
                firstPane.css("width", firstPaneSize);
                firstPane.css("right", size);

                splitter.css("height", Math.max(firstPane[0].getBoundingClientRect().height, secondPane[0].getBoundingClientRect().height));

                observeSizeChange(splitter, firstPane, secondPane, splitterGenericName);

                //Refresh the grid in left/right pane using this function to adjut autowidth
                // if (vm.refreshLeftPane) {
                //     vm.refreshLeftPane();
                // }
            }
        });
}

export function saveSplitterPosition(splitterGenericName) {
    //saving local storage of splitter position
    let firstPane = angular.element(document.getElementById(splitterGenericName + "_pane_0"));
    let secondPane = angular.element(document.getElementById(splitterGenericName + "_pane_1"));

    var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
    window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || { "READ_WRITE": "readwrite" };
    window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;

    if (!window.indexedDB) {
        window.alert(this.vari[0].BROWSER_DOESNT_SUPPORT_INDEXDB);
    }
    var open = indexedDB.open('SPLITTER', 1);

    open.onupgradeneeded = function () {
        var db = event.target.result;
        db.createObjectStore('SPLITTER', { "keypath": "dataType" });
    };

    open.onsuccess = function (e) {
        var db = e.target.result;
        var tx = db.transaction('SPLITTER', "readwrite");
        var store = tx.objectStore('SPLITTER');

        var getGenericName = store.get(splitterGenericName);

        getGenericName.onsuccess = function (C) {
            store.put({ "secondPaneDisplay": secondPane.css("display"), "firstPaneDisplay": firstPane.css("display") }, splitterGenericName);
        };
        getGenericName.onupgradeneeded = function () {
            store.createIndex(splitterGenericName, {});
        };
    };
}

export function importingSplitterPosition(splitterGenericName) {
    //Checking local storage for save splitter position
    var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
    window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || { "READ_WRITE": "readwrite" };
    window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;

    var open = indexedDB.open('SPLITTER', 1);

    open.onsuccess = function(e) {
        var db = e.target.result;
        var tx = db.transaction('SPLITTER', "readwrite");
        var store = tx.objectStore('SPLITTER');

        var splitterInfo = store.get(splitterGenericName);
        splitterInfo.onsuccess = function() {
            if (splitterInfo.result.secondPaneDisplay == "none") {
                hideSecondPane(splitterGenericName);
            }
            if (splitterInfo.result.firstPaneDisplay == "none") {
                hideFirstPane(splitterGenericName);
            }
        };
    };
}

export default tipSplitter;
