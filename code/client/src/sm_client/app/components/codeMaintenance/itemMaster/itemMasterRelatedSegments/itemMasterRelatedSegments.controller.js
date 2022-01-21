// LINT_TAG 42EBE76949C2A86303884C91FD63D11452EC59F101F2B42CEEDBF371B994AF34
'use strict';
import $log from 'hlog';
import ItemMasterController from '../itemMaster.controller';
import GridController from '../../../grid/grid.controller';
import { openDataSegmentFindForm } from '../../../common/dataSegmentFindForm/dataSegmentFindForm.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class ItemMasterRelatedSegments extends ItemMasterController {
    constructor ( itemMasterRelatedSegmentsService, dataService, $state, itemmasterdomain, itemMasterService, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super( 'itemMasterRelatedSegments', dataService, itemmasterdomain, itemMasterService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.itemmasterdomain = itemmasterdomain;
        this.itemMasterRelatedSegmentsService = itemMasterRelatedSegmentsService;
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

        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "itemMasterRelatedSegments tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        $scope.$on('SAVE_RELATED_SEGMENTS', (event, arg) => {
            this.saveRelatedSegments();
        });

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'UPDATE_DOMAIN_OBJ', function ( event, arg ) {
            self.updateDomainItemMasterObjectOnTabChange();
        } );

        $scope.$on( 'CREATE_NEW_CRIT', function ( event, arg ) {
            self.createNewCrit();
        } );

        $scope.$on( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED', function ( event, arg ) {
            self.isDataModified = false;
            self.loadDataOnScreen();
        } );

        $scope.$on( 'LOAD_ITEM_MASTER_HOLD_DATA', function ( event, arg ) {
            self.isDataModified = false;
            self.loadDataOnScreen();
        } );

        this.relatedSegmentListGridContainer = this.enums.RELATED_SEGMENTS_LIST_GRID_CONTAINER;
        this.relatedSegmentListGenericName = this.enums.RELATED_SEGMENTS_LIST_GENERIC_NAME;
        this.allRelatedSegmentList = [];
        this.relatedSegmentList = [];

        if ( this.vari ) {
            this.relatedSegmentListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', () => {
                this.vari = this.dataService.returnLanguage();
                this.relatedSegmentListGridConfig = this.listGetGridConfig( this );
            } );
        }

        // this.itemmasterdomain.createNewDisable = false
        // this.itemmasterdomain.deleteDisable = false

        // this.isDataModified = false
        this.loadDataOnScreen();
    }

    loadDataOnScreen () {
        let self = this;
        this.dataLoading = true;
        this.itemMasterRecord = this.itemmasterdomain.modifiedItemMasterRecord ? angular.copy( this.itemmasterdomain.modifiedItemMasterRecord ) : angular.copy( this.itemmasterdomain.selectedListRow );
        if (this.itemMasterRecord) {
            this.isViewOnly = this.domain.accessType != 'E' || this.itemMasterRecord.businessUnit != this.userData.businessUnit;
            this.gridCanEdit = !this.isViewOnly;
            this.loadRelatedSegmentsData();
        }
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    activeUpdated () {
        this.timeout(() => {
            this.applyRStatusFilter();
            this.manageScreenAccess();
        }, 0);
    }

    addClick () {
        this.findFormLoaded.dataSegment = true;
        this.timeout(() => {
            let params = {
                "appliesTo": 'fleetManagement'
            };
            openDataSegmentFindForm(this, false, params);
        }, 0);
    }

    dataSegmentFindFormGridClickOK (rows) {
        if (rows && rows.length > 0) {
            rows.forEach(row => {
                let found = this.allRelatedSegmentList.find(row1 => row1.elementId == row.elementId && row1.origBusinessUnit == row.businessUnit);
                if (found) {
                    if (found.rstatus == "I") {
                        let warningMessage = this.vari[0].INACTIVE_RELATED_SEGMENT_EXISTS;
                        warningMessage = warningMessage.replace("%1%", row.label);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                found.rstatus = "A";
                                this.applyRStatusFilter();
                            }
                        });
                    }
                } else {
                    this.allRelatedSegmentList.push({
                        "partNumber":           this.itemMasterRecord.partNumber,
                        "businessUnit":         this.userData.businessUnit,
                        "rstatus":              'A',
                        "elementId":            row.elementId,
                        "origBusinessUnit":     row.businessUnit,
                        "label":                row.label,
                        "elementType":          row.elementType,
                        "segmentStyleFormData": row.segmentStyleFormData,
                        "segmentStyleHours":    row.segmentStyleHours,
                        "segmentStyleUse":      row.segmentStyleUse,
                        "intervalHours":        0,
                        "intervalHoursWarn":    0,
                        "lifeLimitHours":       0,
                        "lifeHoursWarn":        0,
                        "intervalUse":          0,
                        "intervalUseWarn":      0,
                        "lifeLimitUse":         0,
                        "lifeUseWarn":          0,
                        "lifeUse":              0,
                        "whoModified":          this.userData.loginId,
                        "dateModified":         null
                    });
                }
            });
            this.applyRStatusFilter();
            this.dataChanged();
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
        let dataGrid = getGridInstance(this.relatedSegmentListGridContainer);
        dataGrid.getSelectedRowsData().forEach(row => {
            row.rstatus = reactivate ? 'A' : 'I';
        });
        this.dataChanged();
        this.applyRStatusFilter();
    }

    loadRelatedSegmentsData() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "partNumber":   this.itemMasterRecord.partNumber,
            "rstatus":      null
        };
        this.dataService.getRelatedSegmentList(params).then(result => result.data).then(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                data.relatedSegmentList = data.relatedSegmentList ? data.relatedSegmentList : [];
                this.allRelatedSegmentList.splice(0, this.allRelatedSegmentList.length, ...data.relatedSegmentList);
                this.applyRStatusFilter();
            }
        });
    }

    applyRStatusFilter () {
        this.relatedSegmentList.splice(0, this.relatedSegmentList.length);
        this.allRelatedSegmentList.forEach(row => {
            if ((this.active && row.rstatus == 'A') || (!this.active && row.rstatus == 'I')) {
                this.relatedSegmentList.push(row);
            }
        });
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getRelatedSegmentsListGridColumns( this.vari[0] );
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
            var dataGrid = getGridInstance( self.relatedSegmentListGridContainer );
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
        gridConfig.stateStoring = initGridStateStoring( self, self.relatedSegmentListGridContainer, self.relatedSegmentListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.relatedSegmentListGridContainer, self.relatedSegmentListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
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

    getRelatedSegmentsListGridColumns(lang) {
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
            // {
            //     "alignment":    'center',
            //     "dataField":    'lifeUse',
            //     "dataType":     'number',
            //     "caption":      lang.LIFE_USE,
            //     "cellTemplate": (container, options) => {
            //         if (!this.active || (options.data.segmentStyleUse != 'T' && options.data.segmentStyleUse != true)) {
            //             container.addClass('readonly');
            //         }
            //         container.append(`${options.data.lifeUse}`);
            //     }
            // },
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
                "dataType":     'datetime',
                "allowEditing": false,
                "caption":      lang.DATE_REVISED,
                "format":       "MM/dd/yyyy hh:mm aa"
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

    updateDomainItemMasterObjectOnTabChange () {
        if ( this.itemMasterRecord ) {
            if ( this.isDataModified && !this.isScreenReadOnly ) {
                this.itemmasterdomain.modifiedItemMasterRecord = this.itemMasterRecord;
            } else {
                this.itemmasterdomain.modifiedItemMasterRecord = this.itemmasterdomain.modifiedItemMasterRecord ? this.itemmasterdomain.modifiedItemMasterRecord : null;
            }
        }
    }

    manageScreenAccess () {
        this.isScreenReadOnly = false;
        this.itemmasterdomain.saveDataDisable = !this.isDataModified && this.itemmasterdomain.modifiedItemMasterRecord ? false : true;
        if ( this.itemmasterdomain.accessType != "E" || (this.itemMasterRecord && (this.itemMasterRecord.businessUnit != this.userData.businessUnit || this.itemMasterRecord.RStatus != "A"))) {
            this.isScreenReadOnly = true;
            this.itemmasterdomain.deleteDisable = true;
            if (this.itemmasterdomain.accessType != "E") {
                this.itemmasterdomain.createNewDisable = true;
                this.itemmasterdomain.deleteDisable = true;
            }
        } else if (this.itemmasterdomain.modifiedItemMasterRecord) {
            this.itemmasterdomain.createNewDisable = true;
            this.itemmasterdomain.deleteDisable = true;
        }
        this.gridCanEdit = !this.isScreenReadOnly && this.active;
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.itemmasterdomain.saveDataDisable = false;
            this.itemmasterdomain.createNewDisable = true;
            this.itemmasterdomain.deleteDisable = true;
        }
    }

    updateSegmentGridData(data) {
        data.relatedSegmentList = data.relatedSegmentList ? data.relatedSegmentList : [];
        this.allRelatedSegmentList.splice(0, this.allRelatedSegmentList.length, ...data.relatedSegmentList);
        this.applyRStatusFilter();
        this.isDataModified = false;
        this.itemmasterdomain.saveDataDisable = true;
        this.itemmasterdomain.createNewDisable = false;
        this.itemmasterdomain.deleteDisable = false;
    }

    saveRelatedSegments () {
        let params = {
            "partNumber":         this.itemMasterRecord.partNumber,
            "businessUnit":       this.itemMasterRecord.businessUnit,
            "relatedSegmentList": this.allRelatedSegmentList
        };
        this.dataService.saveUpdateRelatedSegment(params).then(result => result.data).then(data => {
            if (data.message) {
                if (data.message.includes("INACTIVE_RELATED_SEGMENT_EXISTS")) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        this.updateSegmentGridData(data);
                    });
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.updateSegmentGridData(data);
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
                if ( this.isDataModified || this.itemmasterdomain.modifiedItemMasterRecord ) {
                    event.preventDefault();
                    this.messageDialogBoxService.show(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateDomainItemMasterObjectOnTabChange();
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
}

export default ItemMasterRelatedSegments;
