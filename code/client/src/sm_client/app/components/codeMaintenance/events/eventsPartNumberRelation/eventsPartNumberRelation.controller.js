// LINT_TAG 9BA810468ECDBF8FDE87CDCFBCF5F2215EEA8726A0443C893336F4E46796447F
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
        this.domain.isDataModified = false;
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
            this.saveEventPartNumberRel();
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

        // this.domain.createNewDisable = false
        // this.domain.deleteDisable = false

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
                return this.dataService.getIntervalControl(params).then(result => result.data).then(data => {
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
            "eventType":    this.eventRecord.eventType,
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
            "mode":         'cell',
            "allowEditing": false
        };
        gridConfig.bindingOptions = {
            'dataSource': 'vm.results'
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
        gridConfig.onSelectionChanged = (e) => {
            self.deleteReactivateEnabled = e.selectedRowsData && e.selectedRowsData.length > 0;
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.eventPartNumberRelListGridContainer, self.eventPartNumberRelListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.eventPartNumberRelListGridContainer, self.eventPartNumberRelListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    getPartNumbersListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "dataType":  'string',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataField":          'controlTypeUse',
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    return (data.controlTypeUse == 'T' || data.controlTypeUse == true) ? true : false;
                },
                "caption": lang.CONTROL_TYPE_USE
            },
            {
                "alignment":          'center',
                "dataField":          'controlTypeHours',
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    return (data.controlTypeHours == 'T' || data.controlTypeHours == true) ? true : false;
                },
                "caption": lang.CONTROL_TYPE_HOURS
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
                "alignment": 'center',
                "dataField": 'whoModified',
                "dataType":  'string',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
        ];
        return columns;
    }

    manageScreenAccess () {
        this.isScreenReadOnly = false;
        this.domain.saveDataDisable = !this.domain.isDataModified;
        if ( this.domain.accessType != "E" || (this.eventRecord && (this.eventRecord.businessUnit != this.userData.businessUnit || this.eventRecord.RStatus != "A"))) {
            this.isScreenReadOnly = true;
            this.domain.deleteDisable = true;
            if (this.domain.accessType != "E") {
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
            }
        } else if (this.domain.modifiedEventsRecord) {
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        }
        this.gridCanEdit = !this.isScreenReadOnly && this.active;
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
        }
    }

    saveEventPartNumberRel () {
        let params = {
            "eventType":              this.eventRecord.eventType,
            "businessUnit":           this.eventRecord.businessUnit,
            "eventPartNumberRelList": this.allEventPartNumberRelList
        };
        this.dataService.saveUpdateEventPartNumberRel(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                data.eventPartNumberRelList = data.eventPartNumberRelList ? data.eventPartNumberRelList : [];
                this.allEventPartNumberRelList.splice(0, this.allEventPartNumberRelList.length, ...data.eventPartNumberRelList);
                this.applyRStatusFilter();
                this.isDataModified = false;
                this.domain.recordEdited = false;
                this.domain.saveDataDisable = true;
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
                if ( this.isDataModified || this.domain.modifiedEventsRecord ) {
                    event.preventDefault();
                    this.messageDialogBoxService.show(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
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
