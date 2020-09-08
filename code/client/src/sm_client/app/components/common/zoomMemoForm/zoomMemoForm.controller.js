// LINT_TAG EE230621882B0AA9A1C7F5E2AD47C665B547CCB6DC0260EA012EFCAF7E4AF00E
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

var parentScope = {};
var zmf;

class ZoomMemoFormController extends ComponentController {
    constructor ( $stateParams, $state, $q, $scope, dataService ) {
        super( 'ZoomMemoFormController', dataService, $state, $q, $scope );
        this.name = 'zoomMemoForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initModal();
        let self = this;
        zmf = self;
    }

    initModal() {
        $('#zoomMemo').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#zoomMemo').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#zoomMemo').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
    }
    setElement ( element, header ) {
        this.zoomElement = element;
        this.header = header;
        this.zoomMemoTextValue = this.zoomElement.dataSource[this.zoomElement.bindValue];
        $log.info( this.zoomElement.dataSource[this.zoomElement.bindValue] );
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 500;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.zoomElement.textValue = angular.copy(self.zoomMemoTextValue);
                    self.zoomElement.ngChangeEvent(self.zoomElement.dataSource);
                }
            });
        };
        editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.zoomMemoTextValue',
            "readOnly": 'vm.zoomElement.isReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    zoomMemoFormClickOk () {
        this.zoomElement.dataSource[this.zoomElement.bindValue] = this.zoomMemoTextValue;
        //added for domains that have issues with refreshing bind value
        if (parentScope.closeMemoFormPopUp) {
            parentScope.closeMemoFormPopUp();
        }
        angular.element( "#zoomMemo" ).modal( "hide" );
    }
}

export function openZoomMemoForm ( pageScope, header ) {
    $log.info( "openZoomMemoForm" );
    parentScope = pageScope;
    zmf.setElement( pageScope.zoomElement, header );
}

export default ZoomMemoFormController;