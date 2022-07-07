import angular from 'angular'
import lodash from 'lodash'
import $log from 'hlog'
import { TipQaUiElement } from '../components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';

class UiLayoutUtils {
    setScreenViewOnly(allSections: TipQaUiElement[][]) {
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
    restoreScreenViewable(allSections: TipQaUiElement[][]) {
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
    activateTypeCodeSetup(allSections: TipQaUiElement[][]) {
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
    getViewWithoutDataSources(view: TipQaUiElement[]) {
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

    /** Prepare lookup map with all the elements for the screen against their id **/
    createAndLoadLookUpMap(allSections: TipQaUiElement[][]) {
        let lookUpMap: Map<string|number, TipQaUiElement> = new Map();
        let tempLayoutArray = allSections;
        for (let j = 0; j < tempLayoutArray.length; j++) {
            if (tempLayoutArray[j]) {
                for (let i = 0, temp = tempLayoutArray[j], len = temp.length; i < len; i++) {
                    if (temp[i]) {
                        lookUpMap.set(temp[i].id, temp[i]);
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
}

export const uiLayoutUtils = new UiLayoutUtils();