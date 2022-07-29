// LINT_TAG 7CFA4E76E80AA90D5A65C5CCA9660134D2D4E6898692F4F3BB7DE73C8B0E25B4
'use strict';
import $log from 'hlog';
var controller = {};
import Enums from "../enums";

class DownloadFileController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService, messageDialogBoxService, $http) {
        this.name = 'downloadFile';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.scope = $scope;
        this.messageDialogBoxService = messageDialogBoxService;
        this.$http = $http;
        this.vari = this.dataService.returnLanguage();
        this.activateSecuredFileSystemAccess = (this.vari && this.vari[0] && this.vari[0].ACTIVATE_SECURED_FILE_SYSTEM_ACCESS == 'TRUE');
        $scope.$on( 'UPDATE_LANG', (event, arg) => {
             this.vari = this.dataService.returnLanguage();
             this.activateSecuredFileSystemAccess = (this.vari && this.vari[0] && this.vari[0].ACTIVATE_SECURED_FILE_SYSTEM_ACCESS == 'TRUE');
         });
        this.enums = new Enums();
        controller = this;
    }

    isActivated () {
        //return true;
        let vari = this.dataService.returnLanguage();
        return (vari && vari[0] && vari[0].ACTIVATE_SECURED_FILE_SYSTEM_ACCESS == 'TRUE');
    }

    downloadFileFromServer (method, name, fields, overrideFilename, preserveOnLogout) {
        if (!window.showDirectoryPicker || !this.isActivated()) {
            return this.downloadFileAsLegacy(method, name, fields, overrideFilename);
        } else {
            return this.downloadFileToDirectory(method, name, fields, overrideFilename, preserveOnLogout);
        }
    }

    checkFileAlreadyDownloaded (filename) {
        let index = this.dataService.editedFiles.findIndex(item => item.filename == filename);
        if (index != -1) {
            this.messageDialogBoxService.show(this.dataService.returnLanguage()[0].THE_FILE_HAS_ALREADY_BEEN_DOWNLOADED_FOR_EDITING.replace('%1%', filename), this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        } else {
            return false;
        }
    }

    convertReserved (text) {
        text = text.replaceAll('%', '%25');
        text = text.replaceAll('!', '%21');
        text = text.replaceAll('#', '%23');
        text = text.replaceAll('$', '%24');
        text = text.replaceAll('&', '%26');
        text = text.replaceAll('\'', '%27');
        text = text.replaceAll('(', '%28');
        text = text.replaceAll(')', '%29');
        text = text.replaceAll('*', '%2A');
        text = text.replaceAll('+', '%2B');
        text = text.replaceAll(',', '%2C');
        text = text.replaceAll('/', '%2F');
        text = text.replaceAll(':', '%3A');
        text = text.replaceAll(';', '%3B');
        text = text.replaceAll('=', '%3D');
        text = text.replaceAll('?', '%3F');
        text = text.replaceAll('@', '%40');
        text = text.replaceAll('[', '%5B');
        text = text.replaceAll(']', '%5D');
        return text;
    }

    convertFilename (text) {
        text = text.replaceAll(':', '_');
        text = text.replaceAll('/', '_');
        text = text.replaceAll('\\', '_');
        return text;
    }

    convertFieldsIntoString (fields) {
        let fieldArray = [];
        for (let field in fields) {
            let fieldName = this.convertReserved(`${field}`);
            let fieldValue = this.convertReserved(`${fields[field]}`);
            fieldArray.push(`${fieldName}=${fieldValue}`);
        }
        return fieldArray.join('&');
    }

    trySaveFileToDirectory(filename, data, preserveOnLogout) {
        if (this.dataService.directoryHandle) {
            return this.saveFileToDirectory(filename, data);
        } else {
            return window.showDirectoryPicker().then(directoryHandle => {
                return directoryHandle.requestPermission({ "mode": 'readwrite' }).then(isGranted => {
                    if (isGranted == 'granted') {
                        this.dataService.directoryHandle = directoryHandle;
                        return this.saveFileToDirectory(filename, data, preserveOnLogout);
                    }
                }, () => {
                });
            }, () => {
            });
        }
    }

    getFilename (response) {
        let contentDisposition = response.headers('Content-Disposition');
        if (contentDisposition) {
            let parts = contentDisposition.split(';').map(part => part.split('=', 2).map(fields => fields.trim()));
            for (let part of parts) {
                if (part[0] == 'filename') {
                    if (part[1]) {
                        return this.convertFilename(part[1].substring(1, part[1].length - 1));
                    }
                }
            }
            return "unnamed";
        } else {
            return "unnamed";
        }
    }

    downloadFileToDirectory (method, name, fields, overrideFilename, preserveOnLogout) {
        let promise = null;
        if (method == 'POST') {
            this.dataService.updateRequests(false);
            promise = this.$http({
                "method":  method,
                "url":     this.dataService.API_BASE_URL + name,
                "data":    this.convertFieldsIntoString(fields),
                "headers": {
                    'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                    'Accept':       '*/*'
                },
                "responseType": 'blob'
            });
        } else {
            promise = this.dataService.doPut(name, fields, undefined, { "responseType": "blob" });
        }
        return promise.then((resp) => {
            this.dataService.updateReponses(false);
            let message = resp.headers('Warning');
            if (message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            } else {
                let filename = overrideFilename ? overrideFilename : this.getFilename(resp);
                if (!this.checkFileAlreadyDownloaded(filename)) {
                    this.messageDialogBoxService.show(this.dataService.returnLanguage()[0].THE_FILE_WILL_BE_DOWNLOADED_FOR_VIEWING.replace('%1%', filename), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        return this.trySaveFileToDirectory(filename, resp.data, preserveOnLogout).then(() => {
                            return true;
                        });
                    });
                } else {
                    return true;
                }
            }
        });
    }

    downloadFileAsDataFromServer (method, name, fields) {
        let promise = null;
        if (method == 'POST') {
            this.dataService.updateRequests(false);
            promise = this.$http({
                "method":  method,
                "url":     this.dataService.API_BASE_URL + name,
                "data":    this.convertFieldsIntoString(fields),
                "headers": {
                    'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                    'Accept':       '*/*'
                },
                "responseType": 'blob'
            });
        } else {
            promise = this.dataService.doPut(name, fields, undefined, { "responseType": "blob" });
        }
        return promise.then((resp) => {
            this.dataService.updateReponses(false);
            let message = resp.headers('Warning');
            if (message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return null;
            } else {
                let filename = this.getFilename(resp);
                return {
                    "filename": filename,
                    "data":     resp.data
                };
            }
        });
    }

    downloadFileAsLegacy (method, name, fields, overrideFilename) {
        let promise = null;
        if (method == 'POST') {
            this.dataService.updateRequests(false);
            promise = this.$http({
                "method":  method,
                "url":     this.dataService.API_BASE_URL + name,
                "data":    this.convertFieldsIntoString(fields),
                "headers": {
                    'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                    'Accept':       '*/*'
                },
                "responseType": 'blob'
            });
        } else {
            promise = this.dataService.doPut(name, fields, undefined, { "responseType": "blob" });
        }
        return promise.then((resp) => {
            this.dataService.updateReponses(false);
            let message = resp.headers('Warning');
            if (message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            } else {
                let filename = overrideFilename ? overrideFilename : this.getFilename(resp);
                let dllink = document.createElement('a');
                dllink.href = window.URL.createObjectURL(resp.data);
                dllink.setAttribute("download", filename);
                document.body.appendChild(dllink);
                dllink.click();
                document.body.removeChild(dllink);
                return true;
            }
        });
    }

    saveFileToDirectory (filename, blob, preserveOnLogout) {
        return this.dataService.directoryHandle.getFileHandle(filename, { "create": true }).then(fileHandle => {
            return fileHandle.createWritable({ "keepExistingData": false }).then(stream => {
                return stream.truncate(0).then(() => {
                    return stream.write(blob).then(() => {
                        return stream.close().then(() => {
                            return fileHandle.getFile().then(file => {
                                let thisFile = {
                                    "filename":            filename,
                                    "fileHandle":          fileHandle,
                                    "initialLastModified": file.lastModified
                                };
                                // Filtering savedFiles for if there is a name collision because we are only enforcing
                                // uniqueness for edited files, not merely viewed files.
                                if (!preserveOnLogout) {
                                    this.dataService.savedFiles = this.dataService.savedFiles.filter(other => other.filename != thisFile.filename);
                                    this.dataService.savedFiles.push(thisFile);
                                }
                            }, () => {
                            });
                        }, () => {
                        });
                    }, () => {
                    });
                }, () => {
                });
            }, () => {
            });
        }, () => {
        });
    }
}
/**
 * @deprecated
 * 
 * Use tip-download-file component
 */
export function downloadFileFromServer (method, name, fields, overrideFilename = null, preserveOnLogout = false) {
    return controller.downloadFileFromServer(method, name, fields, overrideFilename, preserveOnLogout);
}

export function downloadFileAsDataFromServer (method, name, fields) {
    return controller.downloadFileAsDataFromServer(method, name, fields);
}

export default DownloadFileController;