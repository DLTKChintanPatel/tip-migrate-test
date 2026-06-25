import { QueryList } from '@angular/core';
import * as lodash from 'lodash';
import { TipAttachmentBarComponent } from '../components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipQaUiComponent } from '../components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { TipQaUiSignalComponent } from '../components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import { TipQaUiElement, TipQaUiElementId } from '../components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import clone from 'clone';

class UiLayoutUtils {
    setScreenViewOnly(allSections: TipQaUiElement[][]): void {
        let tempLayoutArray = allSections;
        for (let j = 0; j < tempLayoutArray.length; j++) {
            if (tempLayoutArray[j]) {
                for (let i = 0, temp = tempLayoutArray[j], len = temp.length; i < len; i++) {
                    if (temp[i]) {
                        temp[i].savedReadOnly = temp[i].isReadOnly ? true : false;
                        temp[i].isReadOnly = true;
                        if (temp[i].attachmentSettings) {
                            temp[i].attachmentSettings = { ...temp[i].attachmentSettings, isViewOnly: true };
                        }
                    }
                }
            }
        }
    }

    /** Restore screen readability */
    restoreScreenViewable(allSections: TipQaUiElement[][]): void {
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
    activateTypeCodeSetup(allSections: TipQaUiElement[][]): void {
        let tempLayoutArray = allSections;
        for (let j = 0; j < tempLayoutArray.length; j++) {
            if (tempLayoutArray[j]) {
                for (let i = 0, temp = tempLayoutArray[j], len = temp.length; i < len; i++) {
                    if (temp[i]) {
                        temp[i].typeCodeSetup = true;
                        // Enable edit without reversing icon ONLY for Data Segment fields (custom elements)
                        if (temp[i].isCustomElement === true) {
                            temp[i].isEditWithoutReversingIconVisible = true;
                        }
                    }
                }
            }
        }
    }

    /** Check if UI item is required before sending it to drawer */
    checkValidationType(view: TipQaUiElement[], receiving: boolean, updateType: Function): boolean {
        if (receiving) {
            view.map((i) => {
                if (i.validationType == 'L' || i.validationType == 'V') {
                    i.validationType = 'O';
                    updateType();
                }
                if (i.forceRequired) {
                    i.forceRequired = false;
                    updateType();
                }
                if (i.isLocked) {
                    i.isLocked = false;
                    updateType();
                }
                if (i.canFlowOver) {
                    i.canFlowOver = false;
                    updateType();
                }
            });
            receiving = false;
        }
        return receiving;
    }

    /** Create ui layout string to store into database */
    generateUiLayoutString(allSections: Map<string, TipQaUiElement[]>): string {
        let uiLayout = {};
        allSections.forEach((value: TipQaUiElement[], key: string) => {
            uiLayout[key] = this.getViewWithoutDataSources(value, true);
        });
        let uiLayoutString = JSON.stringify(uiLayout); 
        return uiLayoutString;
    }
    /*
    * loadUILayout and saveUILayout load and save non-grid tipqaUI html field components - critical, standard, and adminDrawer for a particular screen, type, and BU.
    * If these two methods get more complex than a few lines, please refactor into their own service.
    */
    /** getViewElementWithoutDataSources removes object references from the view array so these object instances are not stored on the server. */
    getViewWithoutDataSources(view: TipQaUiElement[], clearAdditionalComponents: boolean = false): TipQaUiElement[] {
        let viewWithoutDataSources = [];
        if (view) {
            for (let i = 0; i < view.length; i++) { //must maintain order
                if (view[i]) {
                    let viewElement = this.getViewElementWithoutDataSources(view[i]);
                    if (clearAdditionalComponents) {
                        viewElement.attachmentBarComponent = null;
                        viewElement.dataGrid = null;
                    }
                    if(viewElement.checkBoxGroupOptions && viewElement.checkBoxGroupOptions.length > 0) {
                        viewElement.checkBoxGroupOptions = this.getViewWithoutDataSources(viewElement.checkBoxGroupOptions);
                    }
                    viewWithoutDataSources.push(viewElement);
                }
            }
        }
        return viewWithoutDataSources;
    }
    /** getViewElementWithoutDataSources removes object references from a view array element. */
    getViewElementWithoutDataSources(element: TipQaUiElement): TipQaUiElement {
        //Linter may say dataSource & attachmentSettings & the rest are unused variables.  That is ok here as we are deleting the keys in a way.
        //rjw 5/25/2018 : need to disable lint, it gives error  Parsing error: Unexpected token on "...elementWithoutDataSources but this is necessary
        /* eslint-disable */
        const { dataSource, gridContainer, gridConfig, genericName, results, attachmentSettings, attachmentSaveEvent, ngChangeEvent, ngBlurEvent, ngClickEvent, 
            addClickEvent, deleteClickEvent, startStampClickEvent, stopStampClickEvent, zoomMemoEvent, drilldownClickEvent, startSessionEvent, ngEnterEvent, 
            measure, elementType, displayLabelID, isVisible, isImportant, isReadOnly, isRequired, drawRedBorder, width, maxlength, bindValue, bindValue2, 
            dropdownselection, displayButtonID, guiElementsPk, elementId, mruCapable, moduleName, moduleFk, moduleRev, loginId, label, canDelete, numMaxValue, 
            numMinValue, defaultSelectedOption, radioGroupOptions, attributes, groupName, message, messageType, revision, whoModified, dateModified, businessUnit, 
            duration, isLockIconVisible, isRequiredIconVisible, isFlowOverIconVisible, isLookupIconVisible, isNullIconVisible, isSummaryElement, 
            isValidationIconVisible, validationType, isLocked, isAddEnabled, isDeleteEnabled, forceRequired, typeCodeSetup, isDrilldown, inputBindValue, 
            isAddButtonEnable, cssClass, minimum, showSearch, localizationService, labelEditEnabled, segmentLabelEditEnabled, onSegmentLabelEdit, ...elementWithoutDataSources } = element;
        /* eslint-enable */
        return elementWithoutDataSources;
    }

    /**Merge default and saved layout into one. In saved layout we only care about order of element so we need need only id.**/
    mergeUiLayout(savedLayout: TipQaUiElement[], defaultLayout: TipQaUiElement[], allSavedElements: Map<string|number, TipQaUiElement>, 
            allDefaultElements: Map<string|number, TipQaUiElement>): TipQaUiElement[] {
        /**Need to handle following cases:
        1) User should be able to see newly added element in default layout which is not present in saved layout
        2) If we remove element from default layout, we don't need to display it in screen even though saved layout has that element
        3) Element is moved from other section in saved layout.
        4) Element is moved to other section in saved layout.
        **/

        let mergedLayout = lodash.clone(defaultLayout);

        //Case 1
        let savedLayoutIds = savedLayout.map(element => element.id);
        let defaultLayoutTemp = defaultLayout.map(element => element.id);
        let missingElementInSavedLayout = new Array();
        for (let i = 0; i < defaultLayoutTemp.length; i++) {
            //Before adding into missing array, need to check if element is present in other sections
            if (savedLayoutIds.indexOf(defaultLayoutTemp[i]) == -1 && !allSavedElements.get(defaultLayoutTemp[i])) {
                //It means element is newly added in current section which is not available in saved layout
                missingElementInSavedLayout.push(defaultLayoutTemp[i]);
            }
        }
        //Case 2 - This case is handled automaticaly
        //Case 3
        for (let i = 0; i < savedLayoutIds.length; i++) {
            if (defaultLayoutTemp.indexOf(savedLayoutIds[i]) == -1 && allSavedElements.get(savedLayoutIds[i]) && allDefaultElements.get(savedLayoutIds[i])) {
                //It means element is moved from other section to current section
                mergedLayout.push({...lodash.clone(allDefaultElements.get(savedLayoutIds[i])), ...lodash.clone(allSavedElements.get(savedLayoutIds[i]))});
            }
        }
        //Case 4
        for (let i = 0; i < defaultLayoutTemp.length; i++) {
            if (savedLayoutIds.indexOf(defaultLayoutTemp[i]) == -1 && allSavedElements.get(defaultLayoutTemp[i])) {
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
        mergedLayout.sort((x, y) => {
            let xKey = savedLayoutIds.indexOf(x.id);
            let yKey = savedLayoutIds.indexOf(y.id);
            return xKey - yKey;
        });
        return mergedLayout;
    }

    /** Prepare lookup map with all the elements for the screen against their id **/
    createAndLoadLookUpMap(allSections: TipQaUiElement[][]): Map<string|number, TipQaUiElement> {
        let lookUpMap: Map<string|number, TipQaUiElement> = new Map();
        let tempLayoutArray = allSections;
        for (let j = 0; j < tempLayoutArray.length; j++) {
            if (tempLayoutArray[j]) {
                for (let i = 0, temp = tempLayoutArray[j], len = temp.length; i < len; i++) {
                    if (temp[i]) {
                        lookUpMap.set(temp[i].id, temp[i]);
                        if (temp[i].elementType == 'checkboxgroup') {
                           this.addViewDataIntoLookUpMap(lookUpMap, temp[i].checkBoxGroupOptions);
                        }
                    }
                }
            }
        }
        return lookUpMap;
    }

    addViewDataIntoLookUpMap(lookUpMap: Map<string|number, TipQaUiElement>, views: TipQaUiElement[]): void {
        if (views) {
            views.forEach(element => {
                lookUpMap.set(element.id, element);
            });
        }
    }

    // disable changing the validation Icon shown in UI configuration screen
    disableValidationIcons(elements: TipQaUiElement[]): void  {
        elements.forEach(element => {
            element.isValidationIconDisabled = true;
        });
    }

    // enable changing validation Icons
    enableValidationIcons(elements: TipQaUiElement[]): void  {
        elements.forEach(element => {
            element.isValidationIconDisabled = false;
        });
    }

    // disable flow over icon 
    disableFlowOverIcon(elements: TipQaUiElement[]): void  {
        elements.forEach(element => {
            element.isFlowOverIconDisabled = true;
            element.canFlowOver = false;
            element.orignalCanFlowOver = false;
        });
    }

    // enable flow over icon 
    enableFlowOverIcon(elements: TipQaUiElement[]): void  {
        elements.forEach(element => {
            element.isFlowOverIconDisabled = false;
        });
    }

    // if dataSource for a element is null/undefined, setting and empty object; Also setting the default value in model if exist.
    setEmptyDataSourceIfNullAndDefaultValues(elements: TipQaUiElement[]): void {
        elements.forEach(element => {
            if (!element.dataSource) {
                element.dataSource = {};
            }
            if (element.defaultValue && element.bindValue && element.dataSource) {
                element.dataSource[element.bindValue] = element.defaultValue;
            }
        });
    }
    /**
     * @deprecated and removed
     * 
     * Instead of this now use setEmptyDataSourceIfNullAndDefaultValues
     */
    assignUILayoutDataSources(elements: any): void {
        throw "assignUILayoutDataSources is removed, instead use setEmptyDataSourceIfNullAndDefaultValues";
    }

    /** Set the typeCodeChage event*/
    assignTypeCodeChangeEvent(combinedArrayOfAllSection: any, typeCodeValueChangeEvent: any): void {
        let tempLayoutArray = combinedArrayOfAllSection;
        for (let j = 0; j < tempLayoutArray.length; j++) {
            if (tempLayoutArray[j]) {
                for (let i = 0, temp = tempLayoutArray[j], len = temp.length; i < len; i++) {
                    if (temp[i]) {
                        temp[i].typeCodeChangeEvent = typeCodeValueChangeEvent;
                    }
                }
            }
        }
    }

    getAllAttachmentBarComponents(elementComponentList: QueryList<TipQaUiComponent | TipQaUiSignalComponent> | readonly TipQaUiSignalComponent[] | readonly TipQaUiComponent[]): TipAttachmentBarComponent[] {
        let attachmentBarComponentList: TipAttachmentBarComponent[] = [];
        const components = Array.isArray(elementComponentList)
            ? elementComponentList
            : (elementComponentList as QueryList<TipQaUiComponent | TipQaUiSignalComponent>).toArray();
        components.forEach(component => {
            const element = component?.getElement?.();
            if (element && element.elementType && element.elementType.startsWith("attachmentbar")) {
                attachmentBarComponentList.push(component.getAttachmentBarComponent());
            }
        });
        return attachmentBarComponentList;
    }

    getAttachmentBarComponentsByElementIdList(elementComponentList: QueryList<TipQaUiComponent | TipQaUiSignalComponent> | readonly TipQaUiSignalComponent[] | readonly TipQaUiComponent[], elementIdList: (string|number)[]): TipAttachmentBarComponent[] {
        let attachmentBarComponentList: TipAttachmentBarComponent[] = [];
        elementIdList.forEach(elementId => {
            let attachmentBarComponent = this.getAttachmentBarComponentByElementId(elementComponentList, elementId);
            if (attachmentBarComponent) {
                attachmentBarComponentList.push(attachmentBarComponent);
            }
        });
        return attachmentBarComponentList;
    }

    getAttachmentBarComponentByElementId(elementComponentList: QueryList<TipQaUiComponent | TipQaUiSignalComponent> | readonly TipQaUiSignalComponent[] | readonly TipQaUiComponent[], elementId: (string|number)): TipAttachmentBarComponent {
        const components = Array.isArray(elementComponentList)
            ? elementComponentList
            : (elementComponentList as QueryList<TipQaUiComponent | TipQaUiSignalComponent>).toArray();
        let elementComponent = components.find(component => component.getElementId() == elementId && component.getElement().elementType.startsWith("attachmentbar") );
        return elementComponent ? elementComponent.getAttachmentBarComponent() : null;
    }

    bindDataSourceToAllUiElements(allElements: TipQaUiElement[][], scope: any): void {
        allElements.forEach(elementList => this.bindDataSourceToUiElementList(elementList, scope));
    }

    bindDataSourceToUiElementList(elements: TipQaUiElement[], scope: any): void {
        elements.forEach(element => this.bindDataSourceToUiElement(element, scope));
    }

    /** assignUILayoutDataBindSource connects the object reference in this from dataSourceName to be used by the bindValue.
     * This allows the "data" of the field to be seen and edited (bound).
     */
    bindDataSourceToUiElement(element: TipQaUiElement, scope: any): void {
        let dataSource = this.getMultiPartObjectFromThis(element.dataSourceName, scope);
        if (dataSource) {
            element.dataSource = typeof dataSource === 'function' ? dataSource() : dataSource;
        } else {
            // TODO: Fix hlog usage - $log.info('assignUILayoutDataBindSource has missing dataSource. ', element);
        }
    }

    /** getMultiPartObjectFromThis dynamically references an object with multiple levels. ex.  this['auditIdentification']['amRecord'] */
    getMultiPartObjectFromThis(referenceString: string, scope: any): any {
        let obj = scope;
        if (referenceString) {
            let names = referenceString.split(".");
            names.forEach(name => {
                obj = obj[name];
            });
        } else {
            // TODO: Fix hlog usage - $log.warn('getMultiPartObjectFromThis: referenceString is not valid. value is "' + referenceString + '"');
        }
        return obj;
    }

    getClonedElementWithoutComponents(element: TipQaUiElement): TipQaUiElement {
        element.attachmentBarComponent = null;
        element.dataGrid = null;
        return clone.clonePrototype(element);
    }

    /** set validationType off for all of the AdminDrawer elements **/
    setValidationTypeOffForAdminDrawerElements(adminDrawerView: TipQaUiElement[], lookUpUIElementById: Map<TipQaUiElementId, TipQaUiElement>): void {
        adminDrawerView.forEach(element => {
            lookUpUIElementById.get(element.id).validationType = 'O';
            lookUpUIElementById.get(element.id).forceRequired = false;
        });
    }

    /** set validationIcon disable for all of the AdminDrawer elements and enable for other Views**/
    setValidationIconDisableForAdminDrawerAndEnableForOtherViews(drawerView: any, otherViews: any): void {
        if (!isNullOrUndefined(drawerView)) {
            this.disableValidationIcons(drawerView);
            this.disableFlowOverIcon(drawerView);
        }
        if (!isObjectNullOrEmpty(otherViews)) {
            otherViews.forEach(view => {
                this.enableValidationIcons(view);
                this.enableFlowOverIcon(view);
            });
        }
    }

    updateVlidationIconAndFlowOverIconStatus(elementView: TipQaUiElement, isAdminDrowerElement: boolean): void {
        if(!isNullOrUndefined(elementView)){
            if(isAdminDrowerElement){
                elementView.isValidationIconDisabled = true;
                elementView.isFlowOverIconDisabled = true;
                elementView.canFlowOver = false;
                elementView.orignalCanFlowOver = false;
            }else{
                elementView.isValidationIconDisabled = false;
                elementView.isFlowOverIconDisabled = false;
            }
        }
    }

}

export const uiLayoutUtils = new UiLayoutUtils();