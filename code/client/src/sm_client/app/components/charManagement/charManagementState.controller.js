// LINT_TAG F4B03AA6F6ADD09992FDCA71EAF098FEEC807D84B46270F49373F183FACE39E4
'use strict';
import CharManagementController from './charManagement.controller';

class CharManagementStateController extends CharManagementController {
    constructor(dataService, $state, charManagementDomain, $stateParams, $q, $scope, $timeout, charManagementService, messageDialogBoxService) {
        super('charManagement', charManagementService, dataService, $state, charManagementDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.domain.loadCounter = 0;
        this.messageDialogBoxService = messageDialogBoxService;
        this.activate();
        this.usedIp = false;

        if (!this.domain.tesseractWorker) {
            this.createTesseractWorker();
        }
    }

    activate() {
        super.activate();
    }

    getIpAndCreateTesseractWorker()  {
        if (!this.usedIp) {
            this.getServerIpAddress().then(data => {
                this.usedIp = true;
                if (data) {
                    this.createTesseractWorker(data);
                }
            });
        } else {
            this.messageDialogBoxService.show("Language loading failed for tesseract. Characteristic Management Scanning will not work properly.", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    createTesseractWorker(data) {
        let url = data ? data : window.location.href.substring(0, window.location.href.indexOf('/TipQAWeb'));
        if (this.isNullOrEmptyString(url)) {
            this.getIpAndCreateTesseractWorker();
            return;
        }
        this.domain.tesseractWorker = Tesseract.createWorker({
            "workerPath": url + '/TipQAWeb/views/scripts/worker.min.js',
            "corePath":   url + '/TipQAWeb/views/scripts/tesseract-core.wasm.js',
            "langPath":   url + '/TipQAWeb/views/scripts',
            "gzip":       false,
            "logger":     m => console.log(m)
        });

        (async () => {
            this.showLoadPanel();
            try {
                await this.domain.tesseractWorker.load();
                await this.domain.tesseractWorker.loadLanguage('gdt_model_17');
                await this.domain.tesseractWorker.initialize('gdt_model_17');
            }  catch (err) {
                this.getIpAndCreateTesseractWorker();
            }
            this.hideLoadPanel();
        })();
    }
}

export default CharManagementStateController;
