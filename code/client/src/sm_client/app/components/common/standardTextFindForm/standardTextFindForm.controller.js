'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';

var parentScope = {};
var fstxtCtx;

class StandardTextFindFormController extends ComponentController {
    constructor ( $stateParams, $state, $q, $scope, dataService ) {
        super( 'StandardTextFindFormController', dataService, $state, $q, $scope );
        this.dataService = dataService;
        this.scope = $scope;

        this.description = "";
        this.memoText = "";
        this.lang = null;

        this.stdTextGridContainer = 'stdTextGridContainer';

        this.stdTextGridData = [];

        fstxtCtx = this;
    }

    getStdTextGridConfig ( lang ) {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.paginate = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.stdTextGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && self.stdTextGridData && self.stdTextGridData.length > 0 ) {
                e.component.selectRowsByIndexes( 0 );
                let rowdata = e.component.getSelectedRowsData( 0 )[0];
                //let rowdata = self.stdTextGridData[0];
                if ( rowdata ) {
                    self.getMemoText ( self, rowdata );
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if ( e.data ) {
                self.getMemoText ( self, e.data );
            }
        };
        return gridConfig;
    }

    getMemoText ( self, rowdata ) {
        let parm = {};
        parm.moduleType = 'G';
        parm.businessUnit = rowdata.businessUnit;
        parm.rStatus = 'A';
        parm.mtsn = rowdata.standardTextMtsn;
        self.dataService.getStandardRemarkMemo( parm ).then( data => {
            if ( data.data.message ) {
                self.memoText = "";
            } else {
                self.memoText = data.data.text;
            }
        } );
    }

    getListColumns ( lang ) {
        return [
            {
                "alignment": "center",
                "dataField": 'shortDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": "center",
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
    }

    stdTextOkFunction () {
        parentScope.standardTextFindFormGridClickOK( this.memoText );
    }

    stdTextGridClickCancel () {}

    findStdText () {
        angular.element( '#fstxtResult' ).trigger( 'click' );

        let params = {};
        params.businessUnit = this.businessUnit;
        params.module = this.module;
        params.shortDesc = this.description;

        this.dataService.getGStandardText( params ).then( data => {
            $log.info( "getGStandardText: ", data );
            if ( data.data.message ) {
                $log.info( "findStdText:message: ", data.data.message );
                this.stdTextGridData = [];
            } else {
                this.stdTextGridData = data.data.standardRemarks;
                let dataGrid = getGridInstance( this.stdTextGridContainer );
                dataGrid.refresh();
            }
        } );
    }

    setup ( businessUnit, module ) {
        this.module = module;
        this.businessUnit = businessUnit;

        this.findStdText();

        this.stdTextGridConfig = this.getStdTextGridConfig( this.lang );
    }
}

export function openStandardTextFindForm ( pageScope, businessUnit, module ) {
    parentScope = pageScope;
    fstxtCtx.lang = pageScope.vari[0];
    fstxtCtx.setup( businessUnit, module );
}

export default StandardTextFindFormController;
