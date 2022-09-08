// LINT_TAG A668CB898778DB9172A23665D3B03031AF0950DC07DC757AE9758E858822A9E8
'use strict';
import $log from 'hlog';
import Enums from '../enums';
var parentScope = {};
var fileParams = {};
var ffc;

class FileFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService, messageDialogBoxService) {
        this.name = 'fileForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.scope = $scope;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.enums = new Enums();
        this.docURL = this.dataService.API_BASE_URL  + "views/images/doc.png";

        $('#fileForm').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#fileForm').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#fileForm').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#fileForm').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        ffc = this;
    }

    setup() {
        let dzp = {
            "url":                   fileParams.url ? fileParams.url : "/upload",
            "params":                fileParams.addParams,
            "acceptedFiles":         fileParams.acceptedFiles,
            "createImageThumbnails": true,
            "thumbnailMethod":       'contain',
            "addRemoveLinks":        true,
            "dictRemoveFile":        ffc.vari[0].REMOVE,
            "autoProcessQueue":      false,
            "previewTemplate":       '<div class="dz-preview dz-file-preview">\n  <div class="dz-image"><img data-dz-thumbnail /></div>\n  <div class="dz-details">\n    <div class="dz-size"><span data-dz-size></span></div>\n    <div class="dz-filename"><span data-dz-name></span></div>\n  </div>\n  <div class="dz-progress"><span class="dz-upload" data-dz-uploadprogress></span></div>\n  <div class="dz-error-message"><span data-dz-errormessage></span></div>\n  <div class="dz-success-mark"></div>\n  <div class="dz-error-mark"></div>\n</div>',
        };
        if (!fileParams.multi) {
            dzp.maxFiles = 1;
        }

        if (fileParams.nameMatch) {
            dzp.accept = function(file, done) {
                if (file.name !== fileParams.nameMatch ) {
                    let indexOfExtension =  fileParams.nameMatch.lastIndexOf('.');
                    let filename = fileParams.nameMatch.substring(0, indexOfExtension);
                    let extension = fileParams.nameMatch.substring(indexOfExtension + 1);
                    let newFileParams;
                    if (extension == extension.toUpperCase()) {
                        newFileParams = filename + '.' + extension.toLowerCase();
                    } else {
                        newFileParams = filename + '.' + extension.toUpperCase();
                    }
                    if (file.name !== newFileParams) {
                        ffc.messageDialogBoxService.show(fileParams.nameError, ffc.enums.MESSAGE_DIALOG_BOX.OK);
                        ffc.myFileDrop.removeFile(file);
                        done(fileParams.nameError);
                    }
                }
            };
        }
        if (fileParams.acceptedFiles) {
            dzp.acceptedFiles = fileParams.acceptedFiles;
        }
        if (!ffc.myFileDrop) {
            ffc.myFileDrop = new Dropzone("div#fileFormDrop", dzp);
        } else {
            ffc.myFileDrop.removeAllFiles();
            ffc.myFileDrop.enable();
        }
        ffc.myFileDrop.on("addedfile", function(file) {
            $log.info("addedfile: ", file);
            if (!file.type.match(/image.*/)) {
                $log.info("docURL: ", this.docURL);
                ffc.myFileDrop.emit("thumbnail", file, ffc.docURL);
            }
            if (!fileParams.multi) {
                while (ffc.myFileDrop.files[1] != null) {
                    ffc.myFileDrop.removeFile(this.files[0]);
                }
            }
        });
    }

    submitFiles() {
        angular.element('#fileForm').modal('hide');
        if (fileParams.url) {
            ffc.myFileDrop.processQueue();
        } else {
            parentScope.submitFiles(ffc.myFileDrop.files);
        }
        ffc.myFileDrop.disable();
    }

    cancelFiles() {
        angular.element('#fileForm').modal('hide');
        ffc.myFileDrop.disable();
    }
}

export function openFileForm(pageScope, params) {
    parentScope = pageScope;
    fileParams = params;
    ffc.setup();

    angular.element('#fileForm').modal('show');
}

export default FileFormController;