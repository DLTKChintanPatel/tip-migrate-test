// LINT_TAG 104A2D7259006010A4BFB0CED1020B891AD5C790C4ECB3C6568621FD65F62139

import $log from 'hlog';
import ComponentController from '../components.controller';
import lodash from 'lodash';

import { openDataSegmentFindForm } from '../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';
class AdvProductQualityController extends ComponentController {
    constructor ( name, dataService, advProductQualityDomain, advProductQualityService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService) {
        super( name, dataService, $state, $q, $scope, advProductQualityDomain);
        this.scope = $scope;
        this.vari = this.dataService.returnLanguage();
        this.domain = advProductQualityDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.advProductQualityService = advProductQualityService;
        this.userData = this.dataService.getUser().getUserData();
        this.timeout = $timeout;
        this.BROADCAST_MESSAGES = {
            "CREATE_APQ":         'APQ_RECORD_CREATE',
            "SAVE_APQ":           'APQ_RECORD_SAVE',
            "APQ_RECORD_CHANGED": 'APQ_RECORD_CHANGED'
        };
        this.findFormLoaded = {};
        this.getApqAuxiliaryData();
        this.subscribeForRecordLockNotification();
    }

    drilldownAssignedTo() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.domain.getApqRecord().apqWhoResp, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownRevisedBy() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.domain.getApqRecord().whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    isEditingRecord() {
        return (this.domain.isApqCreating || this.domain.isApqUpdating);
    }

    allowPrev() {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentApqRecordIndex > 0 );
    }

    allowNext() {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentApqRecordIndex < ( this.domain.currentGridResults.length - 1 ) );
    }

    canCreateApqRecord() {
        return !this.isEditingRecord();
    }

    canDeleteApqRecord() {
        return !this.isEditingRecord();
    }

    saveOrCancelEnabled() {
        return this.isEditingRecord();
    }

    prevRecord () {
        this.navigateApqRecord ( -1 );
    }

    nextRecord () {
        this.navigateApqRecord ( 1 );
    }

    firstRecord () {
        this.navigateApqRecord ( 0 );
    }

    lastRecord () {
        this.navigateApqRecord( this.domain.currentGridResults.length );
    }

    createApqRecord() {
        this.apqTypeListGridContainer = this.enums.SELECT_APQ_TYPE_LIST_GRID_CONTAINER;
        this.apqTypeListConfigGenericName = this.enums.SELECT_APQ_TYPE_LIST_GRID_GENERIC_NAME;
        this.apqTypeListGridConfig = this.getApqTypeListGrid();
        this.advProductQualityService.getApqTypesToCreate().then( data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.apqTypeListGridData = data.apqTypeList;
            }
        });
        this.showApqTypeModal();
    }

    getApqTypeListGrid () {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.advProductQualityService.getApqTypeListGridColumns( this.vari[0] );
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.apqTypeListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                if (this.apqTypeListGridData && this.apqTypeListGridData.length > 0) {
                    e.component.selectRowsByIndexes( 0 );
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.currentSelectedRowKeys.length > 0) {
                this.apqTypeSelect = e.currentSelectedRowKeys[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if ( gridDoubleClick( e ) ) {
                this.apqTypeSelectOKClick();
            }
        };
        gridConfig.onKeyDown = ( e ) => {
            $log.info( 'onKeyDown', e.jQueryEvent.key );
            if (e.jQueryEvent.key == 'Enter') {
                e.handled = true;
                this.apqTypeSelectOKClick();
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.apqTypeListGridContainer, this.apqTypeListConfigGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.apqTypeListGridContainer, this.apqTypeListConfigGenericName, this.gridConfigList, this.vari[0] );

        return gridConfig;
    }

    apqTypeSelectOKClick () {
        if (this.isNullOrEmpty(this.apqTypeSelect)) {
            return;
        }
        let apqType = this.apqTypeSelect;
        let newApqRecord = this.getNewApqRecord(apqType);
        this.domain.setHeaderInfo( newApqRecord, this.dateToFrmtDateDetailedCorrectHours);
        this.hideApqTypeModal();
        this.domain.setApqData({});

        let params = {
            "type":         apqType.type,
            "typeRev":      apqType.typeRev,
            "businessUnit": apqType.businessUnit
        };
        this.advProductQualityService.getApqTypeHist( params ).then( data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.setApqRecord( newApqRecord );
                this.domain.setApqType( data.apqTypeHist );
                this.setOriginalCurrentApqRecord(this.domain.selectedApqListRow);
                this.domain.selectedApqListRow = null;
                this.setDomainFlagsForApqCreation();
                this.navigateToIdentification({}, this.BROADCAST_MESSAGES.CREATE_APQ);
            }
        } );
    }

    getNewApqRecord(apqType) {
        let newApqRecord = {
            "revision":     1,
            "apqStatus":    'NEW',
            "whoModified":  'NA',
            "apqWhoResp":   this.userData.loginId,
            "apqSupplier":  this.userData.restrictSupplier,
            "siteCode":     this.userData.restrictSupplierSite,
            "businessUnit": this.userData.businessUnit,
            "modLinkFrom":  '',
            "apqnumber":    apqType ? apqType.type + '-NEW' : 'APQ-NEW',
            "apqRev":       'A',
            "apqType":      apqType ? apqType.type : null,
            "typeRev":      apqType ? apqType.typeRev : null
        };
        return newApqRecord;
    }

    navigateToIdentification (stateParams = {}, alternateBroadcastMessage = null) {
        if (this.objectIsEmpty(stateParams) && this.$state.current.name.includes('app.advproductquality.apqidentification')) {
            if (alternateBroadcastMessage) {
                this.scope.$broadcast( alternateBroadcastMessage );
            }
        } else {
            this.$state.go( 'app.advproductquality.apqidentification', stateParams );
        }
    }

    showApqTypeModal() {
        angular.element( '#apqTypeSelectId' ).modal( 'show' );
    }

    hideApqTypeModal() {
        angular.element( '#apqTypeSelectId' ).modal( 'hide' );
    }

    setDomainFlagsForApqCreation() {
        this.domain.setIsApqCreating(true);
        this.domain.setIsApqUpdating(false);
    }

    setOriginalCurrentApqRecord() {
        let currentSelectedRow = angular.copy(this.domain.selectedApqListRow);
        this.domain.setOriginalCurrentSelectedRow(currentSelectedRow);
    }

    deleteApqRecord() {
        //ToDO
    }

    saveChanges() {
        this.scope.$broadcast( this.BROADCAST_MESSAGES.SAVE_APQ );
    }

    cancelChanges() {
        this.domain.setIsApqCreating(false);
        this.domain.setIsApqUpdating(false);
        if (this.domain.originalCurrentSelectedRow) {
            this.setCurrentRecord(this.domain.originalCurrentSelectedRow);
        } else {
            this.domain.setApqData({});
            this.$state.go('app.advproductquality.apqlist');
        }
    }

    downloadReport() {
        //ToDO
    }

    navigateApqRecord ( indexMove ) {
        if ( this.domain.currentGridResults ) {
            if ( indexMove == 0 ) {
                this.selectApqGridRow( 0 );
            } else if ( indexMove >= this.domain.currentGridResults.length - 1 ) {
                this.selectApqGridRow( this.domain.currentGridResults.length - 1 );
            } else {
                this.selectApqGridRow( this.domain.currentApqRecordIndex + indexMove );
            }
        }
    }

    selectApqGridRow ( index ) {
        if ( index > -1 ) {
            if ( this.domain.getApqRecord() && this.domain.getApqRecord().apqsn > 0 ) {
                // todo
                // this.unlockApq( this.domain.getApqRecord().apqsn );
            }

            this.domain.currentApqRecordIndex = index;
            this.setCurrentRecord( this.domain.currentGridResults[this.domain.currentApqRecordIndex] );
        }
    }

    setCurrentRecord ( record ) {
        this.domain.selectedApqListRow = record;
        this.setOriginalCurrentApqRecord(this.domain.selectedApqListRow);
        this.domain.currentApqRecordIndex = this.domain.currentGridResults.indexOf(record);
        this.domain.setApqData({});
        this.getApqData( record )
            .then( data => {
                if ( data.message ) {
                    this.showWarningMessage(data.message);
                } else if ( data.apqRecord ) {
                    this.domain.setApqData(data);
                    this.formatStringToDate(this.domain.getApqRecord());
                    this.domain.setHeaderInfo(this.domain.getApqRecord());
                    this.scope.$broadcast( this.BROADCAST_MESSAGES.APQ_RECORD_CHANGED );
                }
            } );
        if (this.changeSelectedRow) {
            this.changeSelectedRow(false);
        }
    }

    showMessageBox(message, option) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), option);
    }

    getApqData(record) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "apqsn":        record.apqsn,
        };
        return this.advProductQualityService.getApqData( params );
    }

    getApqAuxiliaryData () {
        if ( this.objectIsEmpty(this.domain.apqPwadmin) ) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.advProductQualityService.getApqAuxiliaryData(params)
                .then(data => {
                    if (data.message) {
                        this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.apqPwadmin) {
                            this.domain.apqPwadmin = data.apqPwadmin;
                            this.scope.$broadcast( 'APQPWADMIN_LOADED' );
                        }
                    }
                });
        } else {
            this.scope.$broadcast( 'APQPWADMIN_LOADED' );
        }
    }

    getApqRecordToRead() {
        return lodash.cloneDeep(this.domain.getApqRecord);
    }

    doFocus() {
        if (this.focusId) {
            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }

    getAllDateFieldsOfApqRecord() {
        return [ 'apqDateCreat', 'dateModified', 'dueDate', 'apqExtension', 'dateRiskCompleted',
            'processDateWp', 'processDateAppr', 'processDateWcl', 'processDateCls', 'nextEscDate' ];
    }

    /** formate Date field to save the record */
    formatDatesToString (apqRecord) {
        if (apqRecord) {
            let allDateFields = this.getAllDateFieldsOfApqRecord();
            allDateFields.forEach(dateField => {
                apqRecord[dateField] = apqRecord[dateField] ? this.dateToFrmtDateDetailedCorrectHours(apqRecord[dateField]) : null;
            });
        }
    }

    /** formate Date fields for UI */
    formatStringToDate (apqRecord) {
        if (apqRecord) {
            let allDateFields = this.getAllDateFieldsOfApqRecord();
            allDateFields.forEach(dateField => {
                apqRecord[dateField] = apqRecord[dateField] ? this.frmtDateToDate(apqRecord[dateField]) : null;
            });
        }
    }

    dataModified() {
        this.domain.setIsApqUpdating(true);
        this.setOriginalCurrentApqRecord(this.domain.selectedApqListRow);
    }

    isWebAdminAndFromUiConfig() {
        return (this.userData.isWebAdmin && this.isFromUIConfig);
    }

    /**Called when user click on Add Data segment from APQ Type setup*/
    addDataSegment() {
        let findFormParams = {
            "appliesTo": "APQ"
        };
        openDataSegmentFindForm(this, false, findFormParams);
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRow) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById[selectedElements[i].elementId];
                if (duplicateElement) {
                    this.showWarningMessage("DUPLICATE_DATA_SEGMENT_IN_TAB");
                } else {
                    let newElementToAdd = angular.copy(selectedElements[i]);
                    this.prepareElementToDisplay(newElementToAdd, true);
                    this.adminDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById[newElementToAdd.id] = newElementToAdd;
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                }
            }
        }
    }

    updateCustomElementsValidations(self) {
        if (self.lookUpUIElementById) {
            for (let key in self.lookUpUIElementById) {
                if (self.lookUpUIElementById[key].isCustomElement) {
                    if (self.lookUpUIElementById[key].isRequired != self.lookUpUIElementById[key].forceRequired) {
                        self.lookUpUIElementById[key].isRequired = self.lookUpUIElementById[key].forceRequired;
                        self.isCustomElementUpdated = true;
                    }
                }
            }
        }
    }

    /**Call this function for each custom element */
    prepareElementToDisplay(elementToView, isReadOnly) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = isReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        if (this.isFromUIConfig) {
            elementToView.isRequiredIconVisible = true;
            elementToView.forceRequired = elementToView.isRequired;
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateApqType(this);
            };
        }
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        }
        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (let key in lData) {
                elementToView[key] = lData[key];
            }
        }
        elementToView.dataSourceName = 'customElementData';
        elementToView.ngChangeEventName = "dataModified";
        elementToView.zoomMemoEventName = "openZoomMemoForm";
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if (elementToView.defaultSelectedOption) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings(isReadOnly);
            elementToView.attachmentSaveEvent = () => {
                this[elementToView.ngChangeEventName]();
            };
        }
    }

    getAttachmentSettings(isReadOnly) {
        let attachmentSetting = {
            "isViewOnly":          isReadOnly,
            "moduleType":          "APQ",
            "canInsertAttachment": isReadOnly,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    /**Load custom element in screen */
    loadCustomElements() {
        let moduleFk = this.domain.getApqType() ? this.domain.getApqType().apqTypePk : 0;
        let moduleRev = this.domain.getApqType() ? this.domain.getApqType().typeRev : 0;
        let moduleSn = 0;
        let params = {
            "moduleFk":     moduleFk,
            "moduleRev":    moduleRev,
            "moduleSn":     moduleSn,
            "businessUnit": this.userData.businessUnit,
            "moduleName":   "APQ",
            "screenName":   this.name
        };
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.advProductQualityService.getAllCustomElements(params).then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.elements[i], false);
                            this.adminDrawerView.push(data.elements[i]);
                        }
                    }
                }
            });
        } else {
            return this.$q.resolve([]);
        }
    }

    /**Get custom element data from DB */
    loadCustomElementsData(apqRecord) {
        let elementIdList = [];
        if ( this.lookUpUIElementById ) {
            for ( let key in this.lookUpUIElementById ) {
                if ( this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement ) {
                    elementIdList.push( this.lookUpUIElementById[key].elementId );
                }
            }
        }

        if (apqRecord && apqRecord.apqsn && elementIdList.length > 0) {
            let params = {
                "elementIdList": elementIdList,
                "apqsn":         apqRecord.apqsn,
                "screenName":    this.name,
                "businessUnit":  apqRecord.businessUnit
            };
            return this.advProductQualityService.getSavedCustomElementDataForApq( params ).then( data => {
                let message = data.message;
                if ( message ) {
                    this.showWarningMessage(message);
                } else {
                    if ( data.customElementsData ) {
                        this.assignCustomDataToElement( data.customElementsData );
                    }
                }
            } );
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement ( dataFromDb ) {
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for ( let key in this.lookUpUIElementById ) {
                    if ( dataFromDb[i].elementId == this.lookUpUIElementById[key].elementId ) {
                        switch ( this.lookUpUIElementById[key].elementType ) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if ( dataFromDb[i].textMtsn ) {
                                    this.getMemoTextByMtsn( dataFromDb[i].textMtsn ).then( data => {
                                        this.customElementData[ dataFromDb[i].elementId ] = data.text;
                                        this.lookUpUIElementById[key].memoTextOriginal = angular.copy(this.customElementData[ dataFromDb[i].elementId ]);
                                    });
                                } else {
                                    this.customElementData[ dataFromDb[i].elementId ] = "";
                                }
                                if ( dataFromDb[i].attachmentGrp ) {
                                    this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            case 'number':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                                this.customElementData[ dataFromDb[i].elementId ] = this.frmtDateToDate( dataFromDb[i].dateValue );
                                break;
                            case 'timeControlled':
                                this.customElementData[ dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementData[ dataFromDb[i].elementId + 'ev2'] = this.frmtDateToDate( dataFromDb[i].startTime, true );
                                this.customElementData[ dataFromDb[i].elementId + 'ev3'] = this.frmtDateToDate( dataFromDb[i].endTime, true );
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
    }

    getMemoTextByMtsn( mtsn ) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'APQ',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return this.advProductQualityService.getMemoText( params ).then( data => {
            if ( data ) {
                return data;
            }
        } );
    }

    /**Save custom element data in DB*/
    saveCustomElementsData (apqRecord) {
        let dataToSave = this.createCustomElemenetDataDto();
        return this.$q((resolve, reject) => {
            if (apqRecord && apqRecord.apqsn) {
                let params = {
                    "customElementsData": dataToSave,
                    "loginId":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "apqsn":              apqRecord.apqsn,
                    "screenName":         this.name
                };
                this.advProductQualityService.saveCustomElementDataForApq(params).then(data => {
                    let message = data.message;
                    if (message) {
                        this.showWarningMessage(message);
                    }
                    resolve([]);
                });
            } else {
                resolve([]);
            }
        });
    }

    /**Creat custom element data dto for save request*/
    createCustomElemenetDataDto () {
        let customElementDataDTO = [];
        if ( this.customElementData ) {
            for ( let key in this.customElementData ) {
                if ( key.includes('ev2') && !this.customElementData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if ( key.includes('ev3') && !this.customElementData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            for ( let key in this.customElementData ) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data = {};
                    data.elementId = key;
                    data.guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
                    switch ( this.lookUpUIElementById[key].elementType ) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if (data.memoText != this.lookUpUIElementById[key].memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if ( this.lookUpUIElementById[key].attachmentSettings && this.lookUpUIElementById[key].attachmentSettings.attachmentGrp ) {
                                data.attachmentGrp = this.lookUpUIElementById[key].attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number( this.customElementData[key] );
                            break;
                        case 'date':
                        case 'datetime':
                            data.dateValue = this.customElementData[key] ? this.frmtDateDetailedToDate( this.customElementData[key], true ) : null;
                            break;
                        case 'timeControlled':
                            break;
                        default:
                            break;
                    }
                    customElementDataDTO.push( data );
                }
            }
        }
        return customElementDataDTO;
    }

    updateRecordsToElementsRelation() {
        let elementSpecData = [];
        for (let element in this.lookUpUIElementById) {
            if (this.lookUpUIElementById[element].isCustomElement) {
                let spec = {};
                spec.elementId = this.lookUpUIElementById[element].elementId;
                spec.isRequired = this.lookUpUIElementById[element].isRequired ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        let moduleFk = this.domain.getApqType() ? this.domain.getApqType().apqTypePk : 0;
        let moduleRev = this.domain.getApqType() ? this.domain.getApqType().typeRev : 0;
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params = {
                "enableDataCapture": true,
                "moduleFk":          moduleFk,
                "moduleRev":         moduleRev,
                "moduleName":        "APQ",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.advProductQualityService.updateRecordsToElementsRelation(params).then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                } else {
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    showWarningMessage(msgKey) {
        return this.showMessageBox(msgKey, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    resetEditFlags() {
    }

    // #Record Lock

    shouldCheckRecordLockInThisScreen() {
        return this.name != 'advproductquality' && this.domain.selectedApqListRow && this.domain.selectedApqListRow.apqsn > 0;
    }

    shouldSubscribeToRecordLockForCurrentRecord() {
        return this.isCurrentRecordLockedByCurrentSession() || !this.isCurrentRecordLocked();
    }

    subscribeForRecordLockNotification() {
        if (this.shouldCheckRecordLockInThisScreen()) {
            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
            this.checkRecordLockStatus(this.domain.selectedApqListRow.apqsn, true)
                .then( () => {
                    if ( this.shouldSubscribeToRecordLockForCurrentRecord() ) {
                        if (this.notificationService) {
                            this.notificationService.subscribe(this.getSubscriptionTokenForCurrentApqRecord(), this);
                        }
                    }
                });
        }
    }

    checkRecordLockStatus(lockSn, showInfoMessageIfLockedByOther) {
        this.resetRecordLockInformation();
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "APQ"
        };
        return this.dataService.recordLockStatus(params)
            .then( result => result.data)
            .then(data => {
                this.handleRecordLockStatusResponse(data, lockSn, showInfoMessageIfLockedByOther);
            });
    }

    handleRecordLockStatusResponse(data, lockSn, showInfoMessageIfLockedByOther) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setRecordLockedByOther(data);
            if (showInfoMessageIfLockedByOther) {
                this.showWarningMessage(this.getRecordLockStatusMessage());
            }
        } else if ( data.isLocked && data.lockedBy == this.userData.loginId) {
            return this.handleRecordLockedByLoggedInUser(lockSn, data.lockedInOtherSession, data);
        } else {
            this.resetRecordLockInformation();
        }
    }

    handleRecordLockedByLoggedInUser(lockSn, lockedInOtherSession, recordLockStatus) {
        if (lockedInOtherSession === 'T') {
            return this.showMessageBox("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        return this.updateRecordLockWithNewSession("APQ", lockSn);
                    } else {
                        this.setRecordLockedByOther(recordLockStatus);
                    }
                });
        } else {
            this.setRecordLockedInCurrentSession(lockSn, recordLockStatus);
        }
        return Promise.resolve();
    }

    onNotificationArrived(data) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setRecordLockedByOther(data);
            this.showWarningMessage(this.getRecordLockStatusMessage());
        } else {
            this.handleRecordLockForSameUserOnNotificationArrived(data, "APQ", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.messageDialogBoxService,
                "handleLockInSameSession":          () => {
                    this.setRecordLockedInCurrentSession(data.lockSn, data);
                },
                "handleLockInOtherSession": () => {
                    this.setRecordLockedByOther(data);
                },
                "onClickOkInPrompt": () => this.resetEditFlags()
            });
        }
    }

    updateRecordLockWithNewSession(moduleCode, lockSn) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };
        return this.dataService.updateRecordLockWithNewSession(params)
            .then(result => result.data)
            .then(data => {
                if (data) {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                        this.setRecordLockedByOther(data.lockStatus);
                    } else if (data.recordLock) {
                        this.setRecordLockedInCurrentSession(data.recordLock.lockSn, data.lockStatus);
                    } else {
                        this.setRecordLockedByOther(data.lockStatus);
                    }
                }
            });
    }

    lockApq ( lockSn ) {
        if (lockSn && this.getRecordLockedInCurrentSession() != lockSn) { // not need to lock record which is already locked in current session
            if (this.getRecordLockedInCurrentSession() > 0 ) { // if current session already locked some record and tries to lock anther one then will unlock the previous one
                cleanUpPromise = this.unlockApq(this.getRecordLockedInCurrentSession(), true);
            }
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "APQ",
            };

            return this.dataService.lockRecord(params)
                .then( result => result.data)
                .then(data => {
                    this.handleRecordLockStatusResponse(data.lockStatus, lockSn, false);
                });
        }
    }

    unlockApq ( lockSn, cleanup ) {
        if (lockSn != 0 && lockSn == this.getRecordLockedInCurrentSession()) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "APQ"
            };
            this.dataService.unLockRecord( params, cleanup );
            this.resetRecordLockInformation();
        }
    }

    getRecordLockedInCurrentSession() {
        return this.domain.lockedSnInCurrentSession;
    }

    isCurrentRecordLockedByOther() {
        return this.domain.currentRecordLockedByOther;
    }

    isCurrentRecordLockedByCurrentSession() {
        return this.getRecordLockedInCurrentSession() > 0;
    }

    getRecordLockStatusMessage() {
        return this.domain.recordLockStatusMessage;
    }

    isCurrentRecordLocked() {
        return this.isCurrentRecordLockedByCurrentSession() || this.isCurrentRecordLockedByOther();
    }

    setRecordLockedByOther(recordLockStatus) {
        this.domain.lockedSnInCurrentSession = 0;
        this.domain.currentRecordLockedByOther = true;
        if (!this.objectIsEmpty(recordLockStatus)) {
            this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(recordLockStatus);
        }
        this.setScreenViewOnly();
    }

    resetRecordLockInformation() {
        this.domain.lockedSnInCurrentSession = 0;
        this.domain.currentRecordLockedByOther = false;
        this.domain.recordLockStatusMessage = "";
    }

    setRecordLockedInCurrentSession(sn, recordLockStatus) {
        this.domain.lockedSnInCurrentSession = sn;
        this.domain.currentRecordLockedByOther = false;
        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(recordLockStatus);
    }

    getSubscriptionTokenForCurrentApqRecord() {
        return "APQ" + this.domain.selectedApqListRow.apqsn + this.userData.businessUnit;
    }

    getCurrentRecordSn() {
        return lodash.get(this, "domain.selectedApqListRow.apqsn", 0);
    }

    // TODO:
    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                if (event) {
                    //Warn user if leaving without saving
                    // if (!this.isFromCaUIConfig && this.caRecord && this.caRecord.casn && this.domain.getIsCaUpdating() && !this.continueWithoutSaving) {
                    //     this.goingToStateWithoutSaving = super.getGoingToState();
                    //     event.preventDefault();
                    //     doLogout = false;
                    //     this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                    //     angular.element('#warnOnUnSavedData').modal('show');
                    //     break;
                    // }
                }
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                // this.saveData();
                if ( ( !super.getGoingToState().includes( "app.advproductquality" ) || super.getGoingToState().includes( "app.advproductquality.apqlist" ) )
                    && this.getCurrentRecordSn() ) {
                    super.unlockCa( this.getCurrentRecordSn() );
                }
                // if ( !super.getGoingToState().includes( "app.correctiveaction" ) ) {
                //     this.domain.setCaReturnState(null);
                //     this.domain.clearPreviousStateData();
                // }
                if (this.domain.selectedApqListRow.apqsn) {
                    this.notificationService.unsubscribe(this.getSubscriptionTokenForCurrentApqRecord(), this);
                }
                doLogout = false;
                break;
            // case "tip:download":
            //     if ( this.causeAttachSettings.viewingDoc || this.correctiveActionAttachSettings.viewingDoc || this.preventiveActionAttachSettings.viewingDoc ) {
            //         this.causeAttachSettings.viewingDoc = false;
            //         this.correctiveActionAttachSettings.viewingDoc = false;
            //         this.preventiveActionAttachSettings.viewingDoc = false;
            //         doLogout = false;
            //     }
            //     break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup();
                if ( this.getCurrentRecordSn() ) {
                //     this.saveData( true );
                    this.unlockApq( this.getCurrentRecordSn() );
                }
                if (this.getCurrentRecordSn()) {
                    this.notificationService.unsubscribe(this.getSubscriptionTokenForCurrentApqRecord(), this);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default AdvProductQualityController;
