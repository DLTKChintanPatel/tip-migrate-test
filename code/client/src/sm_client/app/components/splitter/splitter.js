'use strict'

import splitterComponent from './splitter.component';
import paneComponent from './pane.component';

let tipSplitter = angular.module('tipSplitter', [])
.directive('tipSplitter', splitterComponent)
.directive('tipPane', paneComponent);

export function hideFirstPane(splitterGenericName){
    let splitter = document.getElementById(splitterGenericName) && angular.element(document.getElementById(splitterGenericName));
    let leftPane = document.getElementById(splitterGenericName + "_pane_0") && angular.element(document.getElementById(splitterGenericName + "_pane_0"));
    let rightPane = document.getElementById(splitterGenericName + "_pane_1") && angular.element(document.getElementById(splitterGenericName + "_pane_1"));
    let splitHandler = document.getElementById(splitterGenericName + "_split_handler") && angular.element(document.getElementById(splitterGenericName + "_split_handler"));
    if(leftPane && rightPane && splitHandler) {
        leftPane.css("width", "0");
        leftPane.css("display", "none");
        let splitHandlerWidth = splitHandler[0].getBoundingClientRect().width;
        if(splitHandlerWidth > 0) {
            splitHandler[0].setAttribute("width", splitHandler[0].getBoundingClientRect().width);
        }
        splitHandler.css("width", "0");
        splitHandler.css("display", "none");
        rightPane.css("left", "0");
        splitter.css("height", Math.max(leftPane[0].getBoundingClientRect().height, rightPane[0].getBoundingClientRect().height));
    } else {
        let splitter = document.getElementById(splitterGenericName);
        if(splitter) {
            splitter.setAttribute("hideFirstPane", "true");
        }
    }
  }
  
export function showFirstPane(splitterGenericName){
    let splitter = angular.element(document.getElementById(splitterGenericName));
    let leftPane = angular.element(document.getElementById(splitterGenericName + "_pane_0"));
    let rightPane = angular.element(document.getElementById(splitterGenericName + "_pane_1"));
    let splitHandler = angular.element(document.getElementById(splitterGenericName + "_split_handler"));
    let vm = angular.element(document.getElementById(splitterGenericName)).scope().vm;
    vm.getSplitterSettings(splitterGenericName)
        .then(data => {
            let width = "50%";
            if(data.message){
                console.log(data);
            } else {
                let ldata = JSON.parse(data.ldata);
                if(ldata) {
                    if(ldata.orientation == "horizontal") {
                        width = ldata.size;
                        leftPane.css("width", width);
                        leftPane.css("display", "");
                        width = leftPane[0].getBoundingClientRect().width;
                        let handlerWidth = splitHandler[0].getAttribute("width");
                        handlerWidth = Number(handlerWidth);
                        if(isNaN(handlerWidth) || handlerWidth == 0) {
                            handlerWidth = 10;
                        }
                        splitHandler.css("left", width);
                        splitHandler.css("display", "");
                        splitHandler.css("width", handlerWidth);
                        width += handlerWidth;
                        rightPane.css("left", width);
                        splitter.css("height", Math.max(leftPane[0].getBoundingClientRect().height, rightPane[0].getBoundingClientRect().height));
                    }
                }
            }
        });
}

export default tipSplitter;