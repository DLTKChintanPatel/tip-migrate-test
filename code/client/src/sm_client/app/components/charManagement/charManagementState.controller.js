// LINT_TAG D907B45C379142BE2A14358F98315257C8FB51F309046429520B48B5161A8ECD
'use strict';
import CharManagementController from './charManagement.controller';

class CharManagementStateController extends CharManagementController {
    constructor(dataService, $state, charManagementDomain, $stateParams, $q, $scope, $timeout, charManagementService, messageDialogBoxService) {
        super('charManagement', charManagementService, dataService, $state, charManagementDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.domain.loadCounter = 0;
        this.activate();

        if (!this.domain.tesseractWorker) {
            this.createTesseractWorker();
        }
    }

    activate() {
        super.activate();
    }

    createTesseractWorker() {
        let self = this;
        this.getServerIpAddress().then(data => {
            self.domain.tesseractWorker = Tesseract.createWorker({
                "workerPath": data + '/TipQAWeb/views/scripts/worker.min.js',
                "corePath":   data + '/TipQAWeb/views/scripts/tesseract-core.wasm.js',
                "langPath":   data + '/TipQAWeb/views/scripts',
                "gzip":       false,
                "logger":     m => console.log(m)
            });

            (async () => {
                this.showLoadPanel();
                await self.domain.tesseractWorker.load();
                await self.domain.tesseractWorker.loadLanguage('gdt_model_17');
                await self.domain.tesseractWorker.initialize('gdt_model_17');
                this.hideLoadPanel();
            })();
        });
    }
}

export default CharManagementStateController;
