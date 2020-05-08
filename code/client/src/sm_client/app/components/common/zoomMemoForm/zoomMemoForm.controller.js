// LINT_TAG B7FADC7CC1C8AC88725DE79AEFCE09AF8AA876EEB36424719C78C492DCB7AF4B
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
        let self = this;
        zmf = self;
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
        angular.element( "#zoomMemo" ).modal( "hide" );
    }
}

export function openZoomMemoForm ( pageScope, header ) {
    $log.info( "openZoomMemoForm" );
    parentScope = pageScope;
    zmf.setElement( pageScope.zoomElement, header );
}

export default ZoomMemoFormController;