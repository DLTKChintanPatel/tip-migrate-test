// LINT_TAG 57CD770D48FC62C288885A4DB840FD3E08C055F7FF7FBB7CCCB74E4722F43DF5
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';

var parentScope = {};
var fstxtCtx;

class StandardTextFindFormController extends ComponentController {
    constructor ( $stateParams, $state, $q, $scope, $timeout, dataService ) {
        super( 'StandardTextFindFormController', dataService, $state, $q, $scope );
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;

        this.description = "";
        this.memoText = "";
        this.lang = null;

        this.stdTextGridContainer = 'stdTextGridContainer';

        this.stdTextGridData = [];
        this.initModal();

        fstxtCtx = this;
    }

    initModal() {
        $('#standardTextQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#standardTextQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#standardTextQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#standardTextQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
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
            if (e.rowType != 'group' && e.rowType != 'groupFooter') {
                if ( e.data ) {
                    self.getMemoText ( self, e.data );
                }
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.stdTextOkFunction();
                    }, 0);
                }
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
        self.standardTextAttachSettings.attachmentGrp = rowdata.attachmentGrp;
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
        if ( this.standardTextAttachSettings.attachmentGrp ) {
            this.copyAttachments().then(data=> {
                parentScope.standardTextFindFormGridClickOK( this.memoText, this.attachmentGrp, this.attachmentGrpUpdated );
            });
        } else {
            parentScope.standardTextFindFormGridClickOK( this.memoText, this.attachmentGrp, this.attachmentGrpUpdated );
        }
    }

    copyAttachments() {
        var copyAttachmentsDTO = {
            "copyFromAttachmentDTO": {},
            "copyToAttachmentDTO":   this.copyToAttachmentDTO
        };
        copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardTextAttachSettings.moduleType;
        copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
        copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardTextAttachSettings.businessUnit;
        copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardTextAttachSettings.attachmentGrp;

        return this.dataService.copyAttachments( copyAttachmentsDTO )
            .then( result => {
                this.attachmentGrp = result.data;
                if (result.data) {
                    this.attachmentGrpUpdated = true;
                }
            } );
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

    setup ( businessUnit, module, copyToAttachmentDTO ) {
        this.module = module;
        this.memoText = "";
        this.attachmentGrp = 0;
        this.attachmentGrpUpdated = false;
        this.businessUnit = businessUnit;
        this.copyToAttachmentDTO = copyToAttachmentDTO;
        this.findStdText();
        this.initAttachmentBars();
        this.stdTextGridConfig = this.getStdTextGridConfig( this.lang );
    }

    initAttachmentBars() {
        this.standardTextAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.standardTextAttachSettings );
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.memoText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export function openStandardTextFindForm ( pageScope, businessUnit, module, copyToAttachmentDTO ) {
    parentScope = pageScope;
    fstxtCtx.lang = pageScope.vari[0];
    fstxtCtx.setup( businessUnit, module, copyToAttachmentDTO );
}

export default StandardTextFindFormController;
