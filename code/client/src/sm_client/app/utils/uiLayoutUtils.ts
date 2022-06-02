import angular from 'angular'
import lodash from 'lodash'
import $log from 'hlog'
import { TipQaUiElement } from '../components/tipBasicComponents/tipQaUi/tipqaUi.types';

class UiLayoutUtils {
    setScreenViewOnly(allSections) {
        let tempLayoutArray = allSections;
        for (let j = 0; j < tempLayoutArray.length; j++) {
            if (tempLayoutArray[j]) {
                for (let i = 0, temp = tempLayoutArray[j], len = temp.length; i < len; i++) {
                    if (temp[i]) {
                        temp[i].savedReadOnly = temp[i].isReadOnly ? true : false;
                        temp[i].isReadOnly = true;
                        if (temp[i].attachmentSettings) {
                            temp[i].attachmentSettings.isViewOnly = true;
                        }
                    }
                }
            }
        }
    }

    /** Restore screen readability */
    restoreScreenViewable(allSections) {
        let tempLayoutArray = allSections;
        for (let j = 0; j < tempLayoutArray.length; j++) {
            if (tempLayoutArray[j]) {
                for (let i = 0, temp = tempLayoutArray[j], len = temp.length; i < len; i++) {
                    if (temp[i]) {
                        if (temp[i].savedReadOnly !== null && temp[i].savedReadOnly !== undefined) {
                            temp[i].isReadOnly = temp[i].savedReadOnly;
                        }
                    }
                }
            }
        }
    }

    /** Set the typeCodeSetup to true*/
    activateTypeCodeSetup(allSections) {
        let tempLayoutArray = allSections;
        for (let j = 0; j < tempLayoutArray.length; j++) {
            if (tempLayoutArray[j]) {
                for (let i = 0, temp = tempLayoutArray[j], len = temp.length; i < len; i++) {
                    if (temp[i]) {
                        temp[i].typeCodeSetup = true;
                    }
                }
            }
        }
    }

    /** Check if UI item is required before sending it to drawer */
    checkValidationType(view, receiving, updateType, self) {
        if (receiving) {
            view.map(function (i) {
                if (i.validationType == 'L' || i.validationType == 'V') {
                    i.validationType = 'O';
                    updateType(self);
                }
                if (i.forceRequired) {
                    i.forceRequired = false;
                    updateType(self);
                }
                if (i.isLocked) {
                    i.isLocked = false;
                    updateType(self);
                }
                if (i.canFlowOver) {
                    i.canFlowOver = false;
                    updateType(self);
                }
            });
            receiving = false;
        }
        return receiving;
    }

    /** Set the typeCodeChage event*/
    assignTypeCodeChangeEvent(combinedArrayOfAllSection, typeCodeValueChangeEvent) {
        let tempLayoutArray = combinedArrayOfAllSection;
        for (let j = 0; j < tempLayoutArray.length; j++) {
            if (tempLayoutArray[j]) {
                for (let i = 0, temp = tempLayoutArray[j], len = temp.length; i < len; i++) {
                    if (temp[i]) {
                        temp[i].typeCodeChangeEvent = () => {
                            typeCodeValueChangeEvent(this);
                        };
                    }
                }
            }
        }
    }


    /** Create ui layout string to store into database */
    generateUiLayoutString(allSections) {
        let uiLayout = {};
        for (let j = 0; j < allSections.length; j++) {
            uiLayout[allSections[j]] = this.getViewWithoutDataSources(allSections[j]);
        }
        let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.
        return uiLayoutString;
    }
    /*
    * loadUILayout and saveUILayout load and save non-grid tipqaUI html field components - critical, standard, and adminDrawer for a particular screen, type, and BU.
    * If these two methods get more complex than a few lines, please refactor into their own service.
    */
    /** getViewElementWithoutDataSources removes object references from the view array so these object instances are not stored on the server. */
    getViewWithoutDataSources(view) {
        let viewWithoutDataSources = [];
        if (view && angular.isArray(view)) {
            for (let i = 0; i < view.length; i++) { //must maintain order
                if (view[i]) {
                    viewWithoutDataSources.push(this.getViewElementWithoutDataSources(view[i]));
                }
            }
        }
        return viewWithoutDataSources;
    }
    /** getViewElementWithoutDataSources removes object references from a view array element. */
    getViewElementWithoutDataSources(element) {
        //Linter may say dataSource & attachmentSettings & the rest are unused variables.  That is ok here as we are deleting the keys in a way.
        //rjw 5/25/2018 : need to disable lint, it gives error  Parsing error: Unexpected token on "...elementWithoutDataSources but this is necessary
        /* eslint-disable */
        const { dataSource, isGridDisabled, isGridCanEdit, gridContainer, gridConfig, genericName, results, attachmentSettings, attachmentSaveEvent, ngChangeEvent, ngBlurEvent, ngClickEvent, addClickEvent, addClickEventName, deleteClickEvent, deleteClickEventName, startStampClickEvent, stopStampClickEvent, startStampClickEventName, stopStampClickEventName, zoomMemoEvent, drilldownClickEvent, searchClickEvent, startSessionEvent, submitDataEvent, ngEnterEvent, currentSessionSn, measure, elementType, displayLabelID, isVisible, isImportant, isReadOnly, isRequired, drawRedBorder, width, maxlength, dataSourceName, bindValue, bindValue2, ngBlurEventName, ngChangeEventName, ngDownloadEventName, externalLinkEventName, zoomMemoEventName, ngClickEventName, dropdownselection, attachmentSettingsName, attachmentSaveEventName, displayButtonID, guiCustomRecordsFk, guiElementsPk, elementId, mruCapable, moduleName, moduleFk, moduleRev, loginId, label, canDelete, numMaxValue, numMinValue, defaultSelectedOption, radioGroupOptions, attributes, groupName, message, messageType, revision, whoModified, dateModified, businessUnit, $$hashKey, duration, isLockIconVisible, isRequiredIconVisible, isFlowOverIconVisible, isLookupIconVisible, isNullIconVisible, isSummaryElement, isValidationIconVisible, validationType, isLocked, isAddEnabled, isDeleteEnabled, isGridEnabled, forceRequired, typeCodeSetup, isDrilldown, drilldownClickEventName, inputBindValue, ngClickEvent2Name, isAddButtonEnable, cssClass, minimum, ngEnterEventName, showSearch, helpName, localizationService, labelEditEnabled, ...elementWithoutDataSources } = element;
        /* eslint-enable */
        return elementWithoutDataSources;
    }

    /** assignUILayoutDataSources takes the ui layout data stored from the server and re-attaches data source objects
     * by using the name properties.
     */
    assignUILayoutDataSources(view) {
        if (view && angular.isArray(view)) {
            view.forEach(element => {
                if (element.dataSourceName) {
                    // this.assignUILayoutDataBindSource(element);
                }
                if (element.attachmentSettingsName) {
                    // this.assignUILayoutAttachmentBarSettings(element);
                }
                if (element.attachmentSaveEventName) {
                    element.attachmentSaveEvent = (attachmentGrp) => {
                        this[element.attachmentSaveEventName](attachmentGrp);
                    };
                }
                // if (element.elementType != 'tristatecheckbox') {
                if (element.ngChangeEventName) {
                    element.ngChangeEvent = (bindValue, id) => {
                        this[element.ngChangeEventName](bindValue, id);
                    };
                }
                // } else {
                //     if (element.ngChangeEventName) {
                //         element.ngChangeEvent = (e) => {
                //             this.triStateCheckBoxToggled(e);
                //             this[element.ngChangeEventName](element.bindValue, element.id);
                //         };
                //     } else {
                //         element.ngChangeEvent = this.triStateCheckBoxToggled;
                //     }
                // }
                if (element.ngDownloadEventName) {
                    element.ngDownloadEvent = (bindValue, id) => {
                        this[element.ngDownloadEventName](bindValue, id);
                    };
                }
                if (element.ngBlurEventName) {
                    element.ngBlurEvent = (id) => {
                        this[element.ngBlurEventName](id);
                    };
                }
                if (element.ngClickEventName) {
                    element.ngClickEvent = (id) => {
                        this[element.ngClickEventName](id);
                    };
                }
                if (element.externalLinkEventName) {
                    element.externalLinkEvent = (id) => {
                        this[element.externalLinkEventName](id);
                    };
                }
                if (element.ngClickEvent2Name) {
                    element.ngClickEvent2 = (id) => {
                        this[element.ngClickEvent2Name](id);
                    };
                }
                if (element.addClickEventName) {
                    element.addClickEvent = (id) => {
                        this[element.addClickEventName](id);
                    };
                }
                if (element.deleteClickEventName) {
                    element.deleteClickEvent = (id) => {
                        this[element.deleteClickEventName](id);
                    };
                }
                if (element.startStampClickEventName) {
                    element.startStampClickEvent = (id) => {
                        this[element.startStampClickEventName](id);
                    };
                }
                if (element.stopStampClickEventName) {
                    element.stopStampClickEvent = (id) => {
                        this[element.stopStampClickEventName](id);
                    };
                }
                if (element.zoomMemoEventName) {
                    element.zoomMemoEvent = (id) => {
                        this[element.zoomMemoEventName](id);
                    };
                }
                if (element.drilldownClickEventName) {
                    element.drilldownClickEvent = (id) => {
                        this[element.drilldownClickEventName](id);
                    };
                }
                if (element.searchClickEventName) {
                    element.searchClickEvent = (id) => {
                        this[element.searchClickEventName](id);
                    };
                }
                if (element.ngEnterEventName) {
                    element.ngEnterEvent = (id) => {
                        this[element.ngEnterEventName](id);
                    };
                }
                if (element.removeEventName) {
                    element.removeEvent = (id) => {
                        this[element.removeEventName](id);
                    };
                }
                if (element.startSessionEventName) {
                    element.startSessionEvent = (id) => {
                        this[element.startSessionEventName](id);
                    };
                }
                if (element.viewPastResultsEventName) {
                    element.viewPastResultsEvent = (id) => {
                        this[element.viewPastResultsEventName](id);
                    };
                }
                if (element.allOpenEventName) {
                    element.allOpenEvent = (id) => {
                        this[element.allOpenEventName](id);
                    };
                }
                if (element.clearEventName) {
                    element.clearEvent = (id) => {
                        this[element.clearEventName](id);
                    };
                }
                if (element.machineEventName) {
                    element.machineEvent = (id) => {
                        this[element.machineEventName](id);
                    };
                }
                if (element.acceptPolingValueEventName) {
                    element.acceptPolingValueEvent = (id) => {
                        this[element.acceptPolingValueEventName](id);
                    };
                }
                if (element.ngfocusEventName) {
                    element.ngFocusEvent = (id) => {
                        this[element.ngfocusEventName](id);
                    };
                }
                if (element.startDateFieldChangeEventName) {
                    element.startDateFieldChangeEvent = (id, fromCalenderTool) => {
                        this[element.startDateFieldChangeEventName](id, null, fromCalenderTool);
                    };
                }
                if (element.stopDateFieldChangeEventName) {
                    element.stopDateFieldChangeEvent = (id, fromCalenderTool) => {
                        this[element.stopDateFieldChangeEventName](id, fromCalenderTool);
                    };
                }
                if (element.localizationServiceName) {
                    element.localizationService = lodash.get(this, element.localizationServiceName);
                }
                if (element.helpName) {
                    /*element.labelMouseEnterEvent = (id) => {
                        this.openHelpInfo(element.helpName, this);
                    };
                    element.labelMouseLeaveEvent = (id) => {
                        this.cleanHelpTimer(this.timer);
                    };*/
                    element.labelMouseEnterEvent = (id) => {};
                    element.labelMouseLeaveEvent = (id) => {};
                } else {
                    element.labelMouseEnterEvent = (id) => {};
                    element.labelMouseLeaveEvent = (id) => {};
                }
            });
        }
    }
    /** assignUILayoutDataBindSource connects the object reference in this from dataSourceName to be used by the bindValue.
     * This allows the "data" of the field to be seen and edited (bound).
     */
    // assignUILayoutDataBindSource(element) {
    //     let dataSource = this.getMultiPartObjectFromThis(element.dataSourceName);
    //     if (dataSource) {
    //         element.dataSource = dataSource;
    //         if (element.defaultValue) {
    //             element.dataSource[element.bindValue] = element.defaultValue;
    //         }
    //     } else if (element.elementType === 'QBinput') {
    //         if (element.defaultValue) {
    //             if (!element.dataSource) {
    //                 element.dataSource = {};
    //             }
    //             if (!element.dataSource[element.bindValue]) {
    //                 element.dataSource[element.bindValue] = element.defaultValue;
    //             }
    //         }
    //     } else {
    //         $log.info('assignUILayoutDataBindSource has missing dataSource. ', element);
    //     }
    // }
    // assignUILayoutAttachmentBarSettings(element) {
    //     let attachmentSettings = this.getMultiPartObjectFromThis(element.attachmentSettingsName);
    //     if (attachmentSettings) {
    //         element.attachmentSettings = attachmentSettings;
    //     } else {
    //         $log.info('assignUILayoutAttachmentBarSettings has missing attachmentSettings. ', element);
    //     }
    // }
    /** getMultiPartObjectFromThis dynamically references an object with multiple levels. ex.  this['auditIdentification']['amRecord'] */
    getMultiPartObjectFromThis(referenceString) {
        let obj = this;
        if (referenceString) {
            let names = referenceString.split(".");
            names.forEach(name => {
                obj = obj[name];
            });
        } else {
            $log.warn('getMultiPartObjectFromThis: referenceString is not valid. value is "' + referenceString + '"');
        }
        return obj;
    }

    /**Merge default and saved layout into one. In saved layout we only care about order of element so we need need only id.**/
    mergeUiLayout(savedLayout, defaultLayout, allSavedElements, allDefaultElements) {
        /**Need to handle following cases:
        1) User should be able to see newly added element in default layout which is not present in saved layout
        2) If we remove element from default layout, we don't need to display it in screen even though saved layout has that element
        3) Element is moved from other section in saved layout.
        4) Element is moved to other section in saved layout.
        **/

        let mergedLayout = angular.copy(defaultLayout);

        //Case 1
        let savedLayoutIds = savedLayout.map(element => element.id);
        let defaultLayoutTemp = defaultLayout.map(element => element.id);
        let missingElementInSavedLayout = new Array();
        for (let i = 0; i < defaultLayoutTemp.length; i++) {
            //Before adding into missing array, need to check if element is present in other sections
            if (savedLayoutIds.indexOf(defaultLayoutTemp[i]) == -1 && !allSavedElements[defaultLayoutTemp[i]]) {
                //It means element is newly added in current section which is not available in saved layout
                missingElementInSavedLayout.push(defaultLayoutTemp[i]);
            }
        }
        //Case 2 - This case is handled automaticaly
        //Case 3
        for (let i = 0; i < savedLayoutIds.length; i++) {
            if (defaultLayoutTemp.indexOf(savedLayoutIds[i]) == -1 && allSavedElements[savedLayoutIds[i]] && allDefaultElements[savedLayoutIds[i]]) {
                //It means element is moved from other section to current section
                mergedLayout.push(angular.copy(allDefaultElements[savedLayoutIds[i]]));
            }
        }
        //Case 4
        for (let i = 0; i < defaultLayoutTemp.length; i++) {
            if (savedLayoutIds.indexOf(defaultLayoutTemp[i]) == -1 && allSavedElements[defaultLayoutTemp[i]]) {
                //It means element is moved to other section
                for (let j = 0; j < mergedLayout.length; j++) {
                    if (defaultLayoutTemp[i] == mergedLayout[j].id) {
                        mergedLayout.splice(j, 1);
                        break;
                    }
                }
            }
        }
        //Add newly added missing elements found in case 1
        savedLayoutIds = savedLayoutIds.concat(missingElementInSavedLayout);

        //Sort the final layout using the order of saved layout "savedLayoutIds"
        mergedLayout.sort(function (x, y) {
            var xkey = savedLayoutIds.indexOf(x.id);
            var ykey = savedLayoutIds.indexOf(y.id);
            return xkey - ykey;
        });
        return mergedLayout;
    }
    /** Set the screen in view only mode */
    createAndLoadLookUpMap(allSections) {
        let lookUpMap = {};
        let tempLayoutArray = allSections;
        for (let j = 0; j < tempLayoutArray.length; j++) {
            if (tempLayoutArray[j]) {
                for (let i = 0, temp = tempLayoutArray[j], len = temp.length; i < len; i++) {
                    if (temp[i]) {
                        lookUpMap[temp[i].id] = temp[i];
                    }
                }
            }
        }
        return lookUpMap;
    }

    // disable changing the validation Icon shown in UI configuration screen
    disableValidationIcons(elements) {
        elements.forEach(element => {
            element.isValidationIconDisabled = true;
        });
    }

    // if dataSource for a element is null/undefined, setting and empty object; Also setting the default value in model if exist.
    setEmptyDataSourceIfNullAndDefaultValues(elements) {
        elements.forEach(element => {
            if (!element.dataSource) {
                element.dataSource = {};
            }
            if (element.defaultValue && element.bindValue && element.dataSource) {
                element.dataSource[element.bindValue] = element.defaultValue;
            }
        });
    }

    // bind the desired method to the tip qa ui element event, passing nothing to the method.
    bindEventNoArg(scope: object, method : string) {
        return (event: Event, element: TipQaUiElement) => {
            scope[method]();
        };
    }

    // bind the desired method to the tip qa ui element event, passing the event to the method.
    bindEventWithEventArg(scope: object, method : string) {
        return (event: Event, element: TipQaUiElement) => {
            scope[method](event);
        };
    }

    // bind the desired method to the tip qa ui element event, passing the event and element to the method.    
    bindEventWithEventAndElementArg(scope: object, method : string) {
        return (event: Event, element: TipQaUiElement) => {
            scope[method](event, element);
        };
    }

    // bind the desired method to the tip qa ui element event, passing element to the method.    
    bindEventWithElementArg(scope: object, method : string) {
        return (event: Event, element: TipQaUiElement) => {
            scope[method](element);
        };
    }

}

export const uiLayoutUtils = new UiLayoutUtils();