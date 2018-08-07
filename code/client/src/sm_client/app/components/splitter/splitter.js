'use strict'

import splitterComponent from './splitter.component';
import paneComponent from './pane.component';

let tipSplitter = angular.module('tipSplitter', [])
.directive('tipSplitter', splitterComponent)
.directive('tipPane', paneComponent);

export function hideLeftPane(splitterGenericName){
    let leftPane = document.getElementById(splitterGenericName + "_pane_0") && angular.element(document.getElementById(splitterGenericName + "_pane_0"));
    let rightPane = document.getElementById(splitterGenericName + "_pane_1") && angular.element(document.getElementById(splitterGenericName + "_pane_1"));
    let splitHandler = document.getElementById(splitterGenericName + "_split_handler") && angular.element(document.getElementById(splitterGenericName + "_split_handler"));
    if(leftPane && rightPane && splitHandler) {
        leftPane.css("width", "0");
        splitHandler.css("width", "0");
        rightPane.css("left", "0");
    } else {
        let splitter = document.getElementById(splitterGenericName);
        if(splitter) {
            splitter.setAttribute("hideLeftPane", "true");
        }
    }
  }
  
export function showLeftPane(splitterGenericName){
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
                        width = leftPane[0].getBoundingClientRect().width;
                        splitHandler.css("left", width);
                        splitHandler.css("width", "10");
                        width += 10;
                        rightPane.css("left", width);
                    }
                }
            }
        });
}

export default tipSplitter;