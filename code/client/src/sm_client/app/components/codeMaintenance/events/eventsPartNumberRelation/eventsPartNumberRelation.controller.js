// LINT_TAG 3B3517C225CD1EB89DE426BD7B0F297AB1BEDE7915452D6FC12B0214452AE3CE
'use strict';
import $log from 'hlog';
import EventsController from '../events.controller';
import GridController from '../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class EventsPartNumbers extends EventsController {
    constructor ( eventsPartNumberRelationService, dataService, $state, eventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super(eventsPartNumberRelationService, dataService, $state, eventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.fromState = $stateParams.fromState;
        this.domain = eventsdomain;
        this.eventsPartNumberRelationService = eventsPartNumberRelationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.$state = $state;
        this.timeout = $timeout;
        this.findFormLoaded = {};

        this.isScreenReadOnly = true;
        this.gridCanEdit = !this.isScreenReadOnly;
        this.active = true;
        this.deleteReactivateEnabled = false;

        if (!this.userData.licenseInfo.fleetManagement) {
            this.$state.go('error', { "data": this.getVariMessage('NOT_AUTHORIZED') });
            return;
        }

        $scope.$on( 'tip:logout', () => {
            $log.info( "eventsPartNumberRelation tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        $scope.$on('RECORD_CHANGED', (event, arg) => {
            this.isDataModified = false;
            this.loadDataOnScreen();
        });

        $scope.$on('SAVE_DATA', (event, arg) => {
            this.savePartNumbers();
        });

        $scope.$on('CANCEL_DATA', (event, arg) => {
            this.isDataModified = false;
            this.loadDataOnScreen();
        });

        $scope.$on( 'LANGUAGE_READY', () => {
            this.vari = this.dataService.returnLanguage();
        });

        this.eventPartNumberRelListGridContainer = this.enums.EVENT_PART_NUMBER_REL_LIST_GRID_CONTAINER;
        this.eventPartNumberRelListGenericName = this.enums.EVENT_PART_NUMBER_REL_LIST_GENERIC_NAME;
        this.allEventPartNumberRelList = [];
        this.eventPartNumberRelList = [];

        if ( this.vari ) {
            this.eventPartNumberRelListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.eventPartNumberRelListGridConfig = self.listGetGridConfig( self );
            } );
        }

        // this.eventsdomain.createNewDisable = false
        // this.eventsdomain.deleteDisable = false

        // this.isDataModified = false
        this.loadDataOnScreen();
    }

    loadDataOnScreen () {
        let self = this;
        this.dataLoading = true;
        this.eventRecord = this.domain.currentSelectedRecord;
        if (this.eventRecord) {
            this.isViewOnly = this.domain.accessType != 'E' || this.eventRecord.businessUnit != this.userData.businessUnit;
            this.gridCanEdit = !this.isViewOnly;
            this.loadEventPartNumberRelList();
        }
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    activeUpdated () {
        this.applyRStatusFilter();
        this.manageScreenAccess();
    }

    addClick () {
        this.findFormLoaded.partNumber = true;
        this.timeout(() => {
            let params = {
                "forceIntervalControlledItem": 'T'
            };
            openPartNumberFindForm(this, false, params);
        }, 0);
    }

    partNumberFindFormGridClickOK (rows) {
        if (rows && rows.length > 0) {
            rows = rows.filter(row => this.allEventPartNumberRelList.findIndex(row1 => row1.partNumber == row.partNumber && row1.origBusinessUnit == row.businessUnit) == -1);
            let promises = rows.map(row => {
                let params = {
                    "businessUnit": row.businessUnit,
                    "partNumber":   row.partNumber
                };
                this.dataService.getIntervalControl(params).then(result => result.data).then(data => {
                    let eventPartNumberRel = {
                        "eventType":        this.eventRecord.eventType,
                        "businessUnit":     this.userData.businessUnit,
                        "rstatus":          'A',
                        "partNumber":       row.partNumber,
                        "origBusinessUnit": row.businessUnit,
                        "partDesc":         row.partDesc,
                        "whoModified":      null,
                        "dateModified":     null,
                        "controlTypeHours": 'F',
                        "controlTypeUse":   'F',
                        "lifeLimitHours":   'F',
                        "lifeLimitUse":     'F'
                    };
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        data.intervalControlList.forEach(item => {
                            switch (item.controlType) {
                                case "Hours":
                                    eventPartNumberRel.controlTypeHours = 'T';
                                    eventPartNumberRel.lifeLimitHours = item.lifeLimited;
                                    break;
                                case "Use":
                                    eventPartNumberRel.controlTypeUse = 'T';
                                    eventPartNumberRel.lifeLimitUse = item.lifeLimited;
                                    break;
                                default:
                                    break;
                            }
                        });
                    }
                    return eventPartNumberRel;
                });
            });
            this.$q.all(promises).then(rows => {
                this.allEventPartNumberRelList.splice(this.allEventPartNumberRelList.length, 0, ...rows);
                this.applyRStatusFilter();
                this.dataChanged();
            });
        }
    }

    deleteClick () {
        this.messageDialogBoxService.show(this.getVariMessage('CONFIRM_DELETE_RELATION_RECORD'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRecord(false);
            }
        });
    }

    reactivateClick () {
        this.messageDialogBoxService.show(this.getVariMessage('CONFIRM_REACTIVATE_RELATION_RECORD'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRecord(true);
            }
        });
    }

    deleteRecord (reactivate) {
        let dataGrid = getGridInstance(this.eventPartNumberRelListGridContainer);
        dataGrid.getSelectedRowsData().forEach(row => {
            row.rstatus = reactivate ? 'A' : 'I';
        });
        this.dataChanged();
        this.applyRStatusFilter();
    }

    loadEventPartNumberRelList() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "partNumber":   this.eventRecord.partNumber,
            "rstatus":      null
        };
        this.dataService.getEventPartNumberRelList(params).then(result => result.data).then(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                data.eventPartNumberRelList = data.eventPartNumberRelList ? data.eventPartNumberRelList : [];
                this.allEventPartNumberRelList.splice(0, this.allEventPartNumberRelList.length, ...data.eventPartNumberRelList);
                this.applyRStatusFilter();
            }
        });
    }

    applyRStatusFilter () {
        this.eventPartNumberRelList.splice(0, this.eventPartNumberRelList.length);
        this.allEventPartNumberRelList.forEach(row => {
            if ((this.active && row.rstatus == 'A') || (!this.active && row.rstatus == 'I')) {
                this.eventPartNumberRelList.push(row);
            }
        });
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getPartNumbersListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            this.firstLoad = false;
            var dataGrid = getGridInstance( self.eventPartNumberRelListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0) {
                e.component.selectRowsByIndexes( 0 );
            }
        };
        gridConfig.onEditingStart = (e) => {
            e.component.selectRows(e.data, false);
            if (!this.active) {
                e.cancel = true;
            }
            let hoursFields = [ 'intervalHours', 'intervalHoursWarn', 'lifeLimitHours', 'lifeHoursWarn' ];
            if (hoursFields.includes(e.column.dataField) && e.data.segmentStyleHours != 'T' && e.data.segmentStyleHours != true) {
                e.cancel = true;
            }
            let useFields = [ 'intervalUse', 'intervalUseWarn', 'lifeLimitUse', 'lifeUseWarn', 'lifeUse' ];
            if (useFields.includes(e.column.dataField) && e.data.segmentStyleUse != 'T' && e.data.segmentStyleUse != true) {
                e.cancel = true;
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            if (e.parentType == 'dataRow') {
                e.editorOptions.onValueChanged = function ( args ) {
                    e.row.data[e.dataField] = args.value;
                    self.dataChanged();
                };
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            self.deleteReactivateEnabled = e.selectedRowsData && e.selectedRowsData.length > 0;
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.eventPartNumberRelListGridContainer, self.eventPartNumberRelListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.eventPartNumberRelListGridContainer, self.eventPartNumberRelListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    lookUpElementType (lang, elementType) {
        let elementTypes = [
            { "id": 'checkbox', "name": lang.CHECK_BOX },
            { "id": 'date', "name": lang.DATE },
            { "id": 'datetimewithstamp', "name": lang.DATE_AND_TIME },
            { "id": 'input', "name": lang.TEXT_FIELD },
            { "id": 'number', "name": lang.NUMERIC_FIELD },
            { "id": 'textarea', "name": lang.TEXT_BOX },
            { "id": 'attachmentbarWithTextarea', "name": lang.TEXT_BOX_WITH_ATTACHMENT },
            { "id": 'dropdown', "name": lang.DROPDOWN_SELECT },
            { "id": 'timeControlled', "name": lang.TIME_CONTROLLED },
            { "id": 'sectionHeader', "name": lang.SECTION_HEADER },
            { "id": 'radiogroup', "name": lang.RADIO_SELECT },
            { "id": 'timeLapseEvent', "name": lang.TIME_LAPSE_EVENT },
            { "id": 'spcDataEntry', "name": lang.SPC_DATA_ENTRY },
            { "id": 'customDataCalculation', "name": lang.CUSTOM_DATA_CALCULATION },
            { "id": 'recordAsset', "name": lang.RECORD_ASSET_NUMBER_FAMILY },
            { "id": 'receiverInterface', "name": lang.RECEIVER_INTERFACE }
        ];
        let item = elementTypes.find(item => item.id == elementType);
        return item ? item.name : null;
    }

    lookUpFormData (lang, formData) {
        let elementTypes = [
            { "id": 'O', "name": lang.DATA_ONLY },
            { "id": 'H', "name": lang.MAINTAIN_MAXIMUM },
            { "id": 'L', "name": lang.MAINTAIN_MINIMUM }
        ];
        let item = elementTypes.find(item => item.id == formData);
        return item ? item.name : null;
    }

    getPartNumbersListGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'label',
                "dataType":     'string',
                "allowEditing": false,
                "caption":      lang.SEGMENT_NAME
            },
            {
                "alignment":     'center',
                "dataField":     'elementType',
                "dataType":      'string',
                "allowEditing":  false,
                "caption":       lang.SEGMENT_TYPE,
                "customizeText": (e) => this.lookUpElementType(lang, e.value)
            },
            {
                "alignment":          'center',
                "dataField":          'segmentStyleHours',
                "dataType":           'boolean',
                "allowEditing":       false,
                "calculateCellValue": (data) => {
                    return (data.segmentStyleHours == 'T' || data.segmentStyleHours == true) ? true : false;
                },
                "caption": lang.INCREMENT_HOURS
            },
            {
                "alignment":          'center',
                "dataField":          'segmentStyleUse',
                "dataType":           'boolean',
                "allowEditing":       false,
                "calculateCellValue": (data) => {
                    return (data.segmentStyleUse == 'T' || data.segmentStyleUse == true) ? true : false;
                },
                "caption": lang.INCREMENT_USE
            },
            {
                "alignment":     'center',
                "dataField":     'segmentStyleFormData',
                "dataType":      'string',
                "allowEditing":  false,
                "caption":       lang.FORM_DATA,
                "customizeText": (e) => this.lookUpFormData(lang, e.value)
            },
            {
                "alignment":    'center',
                "dataField":    'intervalHours',
                "dataType":     'number',
                "caption":      lang.INTERVAL_HOURS,
                "cellTemplate": (container, options) => {
                    if (!this.active || (options.data.segmentStyleHours != 'T' && options.data.segmentStyleHours != true)) {
                        container.addClass('readonly');
                    }
                    container.append(`${options.data.intervalHours}`);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'intervalHoursWarn',
                "dataType":     'number',
                "caption":      lang.INTERVAL_HOURS_WARN,
                "cellTemplate": (container, options) => {
                    if (!this.active || (options.data.segmentStyleHours != 'T' && options.data.segmentStyleHours != true)) {
                        container.addClass('readonly');
                    }
                    container.append(`${options.data.intervalHoursWarn}`);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'lifeLimitHours',
                "dataType":     'number',
                "caption":      lang.LIFE_LIMIT_HOURS,
                "cellTemplate": (container, options) => {
                    if (!this.active || (options.data.segmentStyleHours != 'T' && options.data.segmentStyleHours != true)) {
                        container.addClass('readonly');
                    }
                    container.append(`${options.data.lifeLimitHours}`);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'lifeHoursWarn',
                "dataType":     'number',
                "caption":      lang.LIFE_HOURS_WARN,
                "cellTemplate": (container, options) => {
                    if (!this.active || (options.data.segmentStyleHours != 'T' && options.data.segmentStyleHours != true)) {
                        container.addClass('readonly');
                    }
                    container.append(`${options.data.lifeHoursWarn}`);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'intervalUse',
                "dataType":     'number',
                "caption":      lang.INTERVAL_USE,
                "cellTemplate": (container, options) => {
                    if (!this.active || (options.data.segmentStyleUse != 'T' && options.data.segmentStyleUse != true)) {
                        container.addClass('readonly');
                    }
                    container.append(`${options.data.intervalUse}`);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'intervalUseWarn',
                "dataType":     'number',
                "caption":      lang.INTERVAL_USE_WARN,
                "cellTemplate": (container, options) => {
                    if (!this.active || (options.data.segmentStyleUse != 'T' && options.data.segmentStyleUse != true)) {
                        container.addClass('readonly');
                    }
                    container.append(`${options.data.intervalUseWarn}`);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'lifeLimitUse',
                "dataType":     'number',
                "caption":      lang.LIFE_LIMIT_USE,
                "cellTemplate": (container, options) => {
                    if (!this.active || (options.data.segmentStyleUse != 'T' && options.data.segmentStyleUse != true)) {
                        container.addClass('readonly');
                    }
                    container.append(`${options.data.lifeLimitUse}`);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'lifeUseWarn',
                "dataType":     'number',
                "caption":      lang.LIFE_USE_WARN,
                "cellTemplate": (container, options) => {
                    if (!this.active || (options.data.segmentStyleUse != 'T' && options.data.segmentStyleUse != true)) {
                        container.addClass('readonly');
                    }
                    container.append(`${options.data.lifeUseWarn}`);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'lifeUse',
                "dataType":     'number',
                "caption":      lang.LIFE_USE,
                "cellTemplate": (container, options) => {
                    if (!this.active || (options.data.segmentStyleUse != 'T' && options.data.segmentStyleUse != true)) {
                        container.addClass('readonly');
                    }
                    container.append(`${options.data.lifeUse}`);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "dataType":     'string',
                "allowEditing": false,
                "caption":      lang.REVISED_BY
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'date',
                "allowEditing": false,
                "caption":      lang.DATE_REVISED
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "dataType":     'string',
                "allowEditing": false,
                "caption":      lang.BUSINESS_UNIT
            },
        ];
        return columns;
    }

    updateDomainEventsObjectOnTabChange () {
        if ( this.eventRecord ) {
            if ( this.isDataModified && !this.isScreenReadOnly ) {
                this.eventsdomain.modifiedEventsRecord = this.eventRecord;
            } else {
                this.eventsdomain.modifiedEventsRecord = this.eventsdomain.modifiedEventsRecord ? this.eventsdomain.modifiedEventsRecord : null;
            }
        }
    }

    manageScreenAccess () {
        this.isScreenReadOnly = false;
        this.eventsdomain.saveDataDisable = this.eventsdomain.modifiedEventsRecord ? false : true;
        if ( this.eventsdomain.accessType != "E" || (this.eventRecord && (this.eventRecord.businessUnit != this.userData.businessUnit || this.eventRecord.RStatus != "A"))) {
            this.isScreenReadOnly = true;
            this.eventsdomain.deleteDisable = true;
            if (this.eventsdomain.accessType != "E") {
                this.eventsdomain.createNewDisable = true;
                this.eventsdomain.deleteDisable = true;
            }
        } else if (this.eventsdomain.modifiedEventsRecord) {
            this.eventsdomain.createNewDisable = true;
            this.eventsdomain.deleteDisable = true;
        }
        this.gridCanEdit = !this.isScreenReadOnly && this.active;
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.eventsdomain.saveDataDisable = false;
            this.eventsdomain.createNewDisable = true;
            this.eventsdomain.deleteDisable = true;
        }
    }

    savePartNumbers () {
        let params = {
            "partNumber":             this.eventRecord.partNumber,
            "businessUnit":           this.eventRecord.businessUnit,
            "eventPartNumberRelList": this.allEventPartNumberRelList
        };
        this.dataService.saveUpdatePartNumber(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                data.eventPartNumberRelList = data.eventPartNumberRelList ? data.eventPartNumberRelList : [];
                this.allEventPartNumberRelList.splice(0, this.allEventPartNumberRelList.length, ...data.eventPartNumberRelList);
                this.applyRStatusFilter();
                this.isDataModified = false;
                this.eventsdomain.saveDataDisable = true;
                this.eventsdomain.createNewDisable = false;
                this.eventsdomain.deleteDisable = false;
            }
        });
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.isDataModified || this.eventsdomain.modifiedEventsRecord ) {
                    event.preventDefault();
                    this.messageDialogBoxService.show(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateDomainEventsObjectOnTabChange();
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    warnClickOK () {
        switch ( this.okExecute ) {
            case "methodReset":
                this.resetMethod();
                break;
            default:
                break;
        }
        this.okExecute = null;
    }
}

export default EventsPartNumbers;
