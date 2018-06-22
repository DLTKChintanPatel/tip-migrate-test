'use strict';
import $log from 'hlog';
import TraceableConfigurationController from '../traceableConfiguration.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridGetSelectedRowsDataAll } from '../../grid/grid.controller';

class TcDetailController extends TraceableConfigurationController {
    constructor ( tcDetailService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, shopfloorexecutiondomain ) {
        super( 'tcDetail', dataService, traceableconfigurationdomain, tcDetailService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.domain.clear();
        this.tcDetailService = tcDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        var self = this;
        this.tcLowerLevelGridContainer = this.enums.TC_LOWER_LEVEL_GRID_CONTAINER;
        this.tcLowerLevelConfigGenericName = this.enums.TC_LOWER_LEVEL_GRID_GENERIC_NAME;
        var self = this;
        this.snUpperLevel = {};
        this.tcLowerLevelList = [];
        this.upperLevelComments = "";
        this.lowerLevelComments = "";
        this.traceableconfigurationdomain = traceableconfigurationdomain;

        $scope.$on( 'tip:logout', () => {
            $log.info( "tcDetail tip:logout" );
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

        if ( this.vari ) {
            this.tcLowerLevelGridConfig = this.getLowerLevelGridConfig( this.vari );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.tcLowerLevelGridConfig = self.getLowerLevelGridConfig( self.vari );
            } );
        }

        if ( this.domain.isShopFloorTc ) {
            this.domain.externalDomain = shopfloorexecutiondomain;
            if ( this.domain.externalDomain ) {
                this.domain.externalDomain.tab = 'TC';
            }
        } else {
            this.domain.externalDomain = null;
        }

        this.tcLowerLevelGridConfig = this.getLowerLevelGridConfig( self.vari );
        this.getTcLowerLevelList();
        this.initAttachmentBars();
        this.applyMenuItemAccess();
        this.loadUpperLevelCommentAttachments( this.domain.tcSelectedRow );
        this.activate();
    }

    initAttachmentBars () {
        this.upperLevelTextArea = {
            "id":            "upperLevelTextArea",
            "isReadOnly":    false,
            "dataSource":    this,
            "bindValue":     "upperLevelComments",
            "ngChangeEvent": "updateUpperLevelCommentsText"
        };

        this.lowerLevelTextArea = {
            "id":            "lowerLevelTextArea",
            "isReadOnly":    false,
            "dataSource":    this,
            "bindValue":     "lowerLevelComments",
            "ngChangeEvent": "updateLowerLevelCommentsText"
        };

        this.upperLevelAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.lowerLevelAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.upperLevelAttachSettings );
        this.setupAttachBars( this.lowerLevelAttachSettings );
    }

    applyMenuItemAccess () {
        if ( !this.userData.menuAccessMap.SNfrmSnConfiguration20 ) {
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_TC_CONFIGURATION;
            this.$state.go( 'error', { "data": this.warningMessage } );
        } else if ( this.userData.menuAccessMap.SNfrmSnConfiguration20.accessType == "E" ) {
            this.isScreenViewOnly = false;
        } else if ( this.userData.menuAccessMap.SNfrmSnConfiguration20.accessType == "V" ) {
            this.isScreenViewOnly = true;
        }
    }

    getLowerLevelGridConfig ( vari ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.tcDetailService.getLowerLevelGridColumns( vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.tcLowerLevelGridContainer, this.tcLowerLevelConfigGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.tcLowerLevelGridContainer, this.tcLowerLevelConfigGenericName, this.gridConfigList, this.vari[0] );
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if ( e.selectedRowsData.length > 0 ) {
                let row = this.getSelectedRow();
                if ( row ) {
                    this.loadLowerLevelCommentAttachments( row );
                }
            }
        };
        return gridConfig;
    }

    getTcLowerLevelList () {
        if ( this.domain.tcSelectedRow ) {
            let params = {
                "ulsn":         this.domain.tcSelectedRow.ulsn,
                "businessUnit": this.userData.businessUnit
            };
            this.tcDetailService.getTraceableConfig( params )
                .then( data => {
                    let message = data.message;
                    if ( message ) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                    } else {
                        this.tcLowerLevelList = data.lowerConfigurationList;
                        this.snUpperLevel = data.snUpperLevel;
                        this.domain.snUpperLevel = this.snUpperLevel;
                    }
                } );
        }
    }

    getSelectedRow () {
        let rows = gridGetSelectedRowsDataAll( this.tcLowerLevelGridContainer );
        return rows[0];
    }

    toggleView ( toggleFullView ) {
        if ( !toggleFullView ) {
            this.domain.fullView = false;
            $( "#shopView" ).addClass( "btn-info" );
            $( "#fullView" ).removeClass( "btn-info" );
        } else {
            this.domain.fullView = true;
            $( "#fullView" ).addClass( "btn-info" );
            $( "#shopView" ).removeClass( "btn-info" );
        }
    }

    loadUpperLevelCommentAttachments ( upperLevelData ) {
        if ( upperLevelData ) {
            this.upperLevelAttachSettings.attachmentGrp = upperLevelData.attachmentGrp;
            let upperLevelTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         upperLevelData.ulConfigMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if ( upperLevelTextReqDto.mtsn != null && upperLevelTextReqDto.mtsn != 0 ) {
                this.tcDetailService.getMemoText( upperLevelTextReqDto )
                    .then( data => {
                        this.upperLevelComments = data.text;
                    } );
            } else {
                this.upperLevelComments = '';
            }
        }
    }

    loadLowerLevelCommentAttachments ( lowerLevelData ) {
        if ( lowerLevelData ) {
            this.lowerLevelAttachSettings.attachmentGrp = lowerLevelData.attachmentGrp;
            let upperLevelTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         lowerLevelData.llCustMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if ( upperLevelTextReqDto.mtsn != null && upperLevelTextReqDto.mtsn != 0 ) {
                this.tcDetailService.getMemoText( upperLevelTextReqDto )
                    .then( data => {
                        this.lowerLevelComments = data.text;
                    } );
            } else {
                this.lowerLevelComments = '';
            }
        }
    }

    cleanup ( eventType ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                doLogout = false;
                break;
            case "tip:download":
                if ( this.lowerLevelAttachSettings.viewingDoc || this.upperLevelAttachSettings.viewingDoc ) {
                    this.lowerLevelAttachSettings.viewingDoc = false;
                    this.upperLevelAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getIndenturedList(){
        let params = {
            businessUnit: this.userData.businessUnit,
            //ulsn: 39,
            ulsn: this.traceableconfigurationdomain.tcSelectedRow.ulsn
        }

        this.tcDetailService.getTcManageIndentureList(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#warningMessageTcDetail').modal('show');
                } else {
                    this.traceableconfigurationdomain.manageIndenturedList = data;
                    if ( this.domain.isShopFloorTc ) {
                        this.$state.go("app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindentureconfig");
                    }
                }
            });
    }
}

export default TcDetailController;
