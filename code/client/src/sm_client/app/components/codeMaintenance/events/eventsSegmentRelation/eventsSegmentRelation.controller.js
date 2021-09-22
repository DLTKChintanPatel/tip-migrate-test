// LINT_TAG 62F24AB684E8189856A2940EDB23F3B593B108785EDA5656A533E946286D9FE3
'use strict';
import $log from 'hlog';
import EventsController from '../events.controller';
import GridController from '../../../grid/grid.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class EventsEventSegmentRel extends EventsController {
    constructor ( eventsSegmentRelationService, dataService, $state, eventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile ) {
        super(eventsSegmentRelationService, dataService, $state, eventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.eventsSegmentRelationService = eventsSegmentRelationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.$state = $state;
        this.timeout = $timeout;
        this.$compile = $compile;

        this.isScreenReadOnly = true;
        this.gridCanEdit = !this.isScreenReadOnly;

        if (!this.userData.licenseInfo.fleetManagement) {
            this.$state.go('error', { "data": this.getVariMessage('NOT_AUTHORIZED') });
            return;
        }

        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "eventsSegmentRelation tip:logout" );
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

        $scope.$on('RECORD_CHANGED', (event, arg) => {
            this.isDataModified = false;
            this.loadDataOnScreen();
        });

        $scope.$on('SAVE_DATA', (event, arg) => {
            this.saveEventSegmentRel();
        });

        $scope.$on('CANCEL_DATA', (event, arg) => {
            this.isDataModified = false;
            this.loadDataOnScreen();
        });

        this.eventSegmentRelListGridContainer = this.enums.EVENT_SEGMENT_REL_LIST_GRID_CONTAINER;
        this.eventSegmentRelListGenericName = this.enums.EVENT_SEGMENT_REL_LIST_GENERIC_NAME;
        this.eventSegmentRelList = [];

        this.eventSegmentRelPartsListGridContainer = this.enums.EVENT_SEGMENT_REL_PARTS_LIST_GRID_CONTAINER;
        this.eventSegmentRelPartsListGenericName = this.enums.EVENT_SEGMENT_REL_PARTS_LIST_GENERIC_NAME;
        this.eventSegmentRelPartsList = [];

        if ( this.vari ) {
            this.eventSegmentRelListGridConfig = this.listGetGridConfig( this );
            this.eventSegmentRelPartsListGridConfig = this.relPartslistGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', () => {
                this.vari = this.dataService.returnLanguage();
                this.eventSegmentRelListGridConfig = this.listGetGridConfig( this );
                this.eventSegmentRelPartsListGridConfig = this.relPartsListGetGridConfig( this );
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
        this.eventRecord = this.domain.modifiedEventsRecord ? angular.copy( this.domain.modifiedEventsRecord ) : angular.copy( this.domain.selectedListRow );
        if (this.eventRecord) {
            this.isViewOnly = this.domain.accessType != 'E' || this.eventRecord.businessUnit != this.userData.businessUnit;
            this.gridCanEdit = !this.isViewOnly;
            this.loadEventSegmentRelData();
        }
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    loadEventSegmentRelData() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "eventType":    this.eventRecord.eventType,
            "rstatus":      'A'
        };
        this.dataService.getRelatedSegmentList(params).then(result => result.data).then(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                data.eventSegmentRelList = data.eventSegmentRelList ? data.eventSegmentRelList : [];
                this.eventSegmentRelList.splice(0, this.eventSegmentRelList.length, ...data.eventSegmentRelList);
            }
        });
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getEventSegmentRelListGridColumns( this.vari[0] );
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
            var dataGrid = getGridInstance( self.eventSegmentRelListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0) {
                e.component.selectRowsByIndexes( 0 );
            }
        };
        gridConfig.onEditingStart = (e) => {
            e.component.selectRows(e.data, false);
        };
        gridConfig.onEditorPreparing = ( e ) => {
            if (e.parentType == 'dataRow') {
                e.editorOptions.onValueChanged = function ( args ) {
                    e.row.data[e.dataField] = args.value;
                    self.dataChanged();
                };
            }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.eventSegmentRelListGridContainer, self.eventSegmentRelListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.eventSegmentRelListGridContainer, self.eventSegmentRelListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    relPartsListGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getEventSegmentRelPartsListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": false
        };
        gridConfig.bindingOptions = {
            'dataSource': 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            this.firstLoad = false;
            var dataGrid = getGridInstance( self.eventSegmentRelPartsListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0) {
                e.component.selectRowsByIndexes( 0 );
            }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.eventSegmentRelPartsListGridContainer, self.eventSegmentRelPartsListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.eventSegmentRelPartsListGridContainer, self.eventSegmentRelPartsListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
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

    getEventSegmentRelListGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'label',
                "dataType":     'string',
                "allowEditing": false,
                "caption":      lang.DESCRIPTION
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
                "dataField":    'snEventSegmentRelPk',
                "dataType":     'string',
                "allowEditing": false,
                "caption":      lang.RELATED_PN,
                "cellTemplate": (container, options) => {
                    container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.openEventSegmentRelPartsModal(${options.data.origBusinessUnit}, ${options.data.elementId})"></i>`)(this.$scope));
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToEvent',
                "dataType":           'boolean',
                "allowEditing":       false,
                "calculateCellValue": (data) => {
                    return (data.appliesToEvent == 'T' || data.appliesToEvent == true) ? true : false;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                },
                "caption": lang.APPLIES_TO_EVENT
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

    getEventSegmentRelPartsListGridColumns(lang) {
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
        }
        this.gridCanEdit = !this.isScreenReadOnly;
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
        }
    }

    saveEventSegmentRel () {
        let params = {
            "eventType":           this.eventRecord.eventType,
            "businessUnit":        this.eventRecord.businessUnit,
            "eventSegmentRelList": this.eventSegmentRelList
        };
        this.dataService.saveUpdateRelatedSegment(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                data.eventSegmentRelList = data.eventSegmentRelList ? data.eventSegmentRelList : [];
                this.eventSegmentRelList.splice(0, this.eventSegmentRelList.length, ...data.eventSegmentRelList);
                this.isDataModified = false;
                this.domain.recordEdited = false;
                this.domain.saveDataDisable = true;
            }
        });
    }

    openEventSegmentRelPartsModal (businessUnit, elementId) {
        let params = {
            "elementId":    elementId,
            "businessUnit": businessUnit
        };
        this.dataService.getEventSegmentRelParts(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.eventSegmentRelPartsList.splice(0, this.eventSegmentRelPartsList.length, ...data.itemMasterList);
                angular.element('#relParts').modal('show');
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
                if ( this.isDataModified ) {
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
}

export default EventsEventSegmentRel;
