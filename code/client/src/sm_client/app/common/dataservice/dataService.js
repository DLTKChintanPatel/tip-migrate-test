// LINT_TAG FFD1A9DFEFE7310828FAF23F3A481372A67000EAD32A46F86550C8C37210A09E
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import DashboardRequestDto from './dataTransferObject/dashboardRequestDto';
import NonconformanceListRequestDto from './dataTransferObject/nonconformanceListRequestDto';
import WorkOrderSerialsRequestDTO from './dataTransferObject/workOrderSerialsRequestDTO';

const HTTP = new WeakMap();
const Q = new WeakMap();
const USER = new WeakMap();
const MruMap = new Map();

class DataService {
    constructor($q, $http, restService) {
        this.API_BASE_URL = restService.getUrl();

        Q.set(this, $q);

        HTTP.set(this, $http);
        this.xhr = 0;
        this.languageObject = null;
        this.woListSelectedRowKey = 0;
        this.pageIndex;
        this.childIndex = 0;
        this.woListState = {};
        this.ncData = {};
        this.uiLayoutCache = {};
        this.gridLayoutConfigCache = {};
        this.customElementIdCache = {};
        this.caReturning = false;
        this.hasLangObj = false;

        this.systemDelimiter = '';
        this.listDelimiters = ',';
        this.mruMapLoaded = false;
        this.startMs = null;
        this.lastUserActivityUpdated = 0;
        this.lastUserActivity = 0;
        this.dateCalibration = null;
        this.activityCheckInterval = 20; //In minutes
        this.sessionTimeout = {};
        this.pollForLoggedInUsersTimeout = null;

        this.directoryHandle = null;
        this.savedFiles = [];
        this.editedFiles = [];
        this.checkedInFiles = [];
        this.deleteOnUnload = true;

        this.serverIpAddress = 'http://localhost:8080';
    }

    deleteFilesFromDirectory () {
        let savedFiles = this.savedFiles;
        this.savedFiles = [];
        this.editedFiles = [];
        return Promise.all(savedFiles.map(item => {
            return this.directoryHandle.removeEntry(item.filename).then(() => {
            }, () => {
            });
        }));
    }

    deleteEditedFilesFromDirectory () {
        let editedFiles = this.editedFiles;
        this.savedFiles = this.savedFiles.filter(aFile => editedFiles.findIndex(otherFile => otherFile.filename == aFile.filename) == -1);
        this.editedFiles = [];
        return Promise.all(editedFiles.map(item => {
            return this.directoryHandle.removeEntry(item.filename).then(() => {
            }, () => {
            });
        }));
    }

    getUserActivityCheckInterval() {
        return 60 * 1000;
        // if (this.getUser() && this.getUser().getUserData() && this.getUser().getUserData().setupObj && this.getUser().getUserData().setupObj.inactiveUserTime < 25) {
        //     //If global product parameter timeout is less than 25 then reduce the activityCheckInterval
        //     this.activityCheckInterval = this.getUser().getUserData().setupObj.inactiveUserTime / 2;
        // }
        // return this.activityCheckInterval * 60 * 1000;
    }

    getDateCalibration () {
        if (this.dateCalibration == null) {
            let url = this.API_BASE_URL + "getCurrentDBDate";
            let params = {};
            let queryJson = angular.toJson(params);
            return HTTP.get(this).put(url, queryJson).then(data => {
                this.dateCalibration = new Date(data.data.currentDate).getTime() - new Date().getTime();
                return this.dateCalibration;
            });
        } else {
            return Promise.resolve(this.dateCalibration);
        }
    }

    isUndefinedOrNull(obj) {
        return !angular.isDefined(obj) || obj === null;
    }

    /* FOR DUMMY */
    getHttp() {
        return HTTP.get(this);
    }
    setUser(user) {
        USER.set(this, user);
    }
    getUser() {
        return USER.get(this);
    }

    getVersionInfo() {
        return this.doPut('getBuildVersionDetails', {});
    }

    getSystemDelimiter() {
        if (this.systemDelimiter.length == 0) {
            // TODO eventually get this from db settings
            this.systemDelimiter = ",";
        }
        return this.systemDelimiter;
    }

    getMRUList(mapname) {
        if (!this.mruMapLoaded) {
            this.readMRUItems();
        }
        if (mapname) {
            let rmap = MruMap.get(mapname);
            if (!rmap) {
                rmap = [];
                MruMap.set(mapname, rmap);
            }
            return rmap;
        }
    }

    addMRUEntry(mapName, entry) {
        let mruValues = this.getMRUList(mapName);
        this.addToArray(mruValues, entry, 10);
        this.setMRUItems(MruMap);
    }

    setMRUItems(map) {
        let req = {
            "loginId": this.getUser().getUserData().loginId,
            "lData":   JSON.stringify([ ...map ])
        };
        this.doPut("web/setMRUItems", req);
    }

    readMRUItems() {
        let req = {
            "loginId": this.getUser().getUserData().loginId,
            "lData":   JSON.stringify([])
        };
        this.mruMapLoaded = true;
        this.doPut("web/getMRUItems", req).then(resp => {
            if (resp.data.ldata !== undefined && resp.data.ldata !== null && resp.data.ldata !== "") {
                let pairArray = JSON.parse(resp.data.ldata);
                for (let pair of pairArray) {
                    let rmap = MruMap.get(pair[0]);
                    if (!rmap) {
                        rmap = [];
                        MruMap.set(pair[0], rmap);
                    }
                    let copy = [ ...rmap ];
                    rmap.splice(0, rmap.length);
                    copy.reverse();
                    pair[1].reverse();
                    for (let entry of pair[1]) {
                        this.addToArray(rmap, entry, 10);
                    }
                    for (let entry of copy) {
                        this.addToArray(rmap, entry, 10);
                    }
                }
            } else {
                return new Map();
            }
        });
    }

    addToArray(arr, val, limit) {
        let idx = lodash.indexOf(arr, val);
        if (idx >= 0) {
            arr.splice(idx, 1);
        }
        arr.unshift(val);
        if (limit && limit > 0) {
            while (arr.length > limit) {
                arr.pop();
            }
        }
    }

    getCurrentDBTime() {
        return this.doPut('getCurrentDBDate', {});
    }

    getAllTimeZoneList() {
        return this.doPut('getAllTimeZoneList', {});
    }

    initStartMs() {
        this.startMs = new Date().getTime();
    }

    getStartMs() {
        return this.startMs;
    }

    getListDelimiters() {
        return this.listDelimiters;
    }

    setSelectedRowKey(key) {
        this.woListSelectedRowKey = key;
        console.log("ds---SETRowKey", this.woListSelectedRowKey);
    }

    getSelectedRowKey() {
        console.log("ds--- GETRowKey", this.woListSelectedRowKey);
        return this.woListSelectedRowKey;
    }

    setSelectedPageIndex(pageIndex) {
        this.pageIndex = pageIndex;
        console.log("ds---SETPAGE INdex", this.pageIndex);
    }

    getSelectedPageIndex() {
        console.log("ds--- GET CHild INdex", this.pageIndex);
        return this.pageIndex;
    }

    getChildIndex() {
        console.log("ds--- GET Child INdex", this.childIndex);
        return this.childIndex;
    }

    setChildIndex(childIndex) {
        this.childIndex = childIndex;
        console.log("ds---SETPAGE INdex", this.childIndex);
    }

    setWoListState(woListState) {
        this.woListState = woListState;
    }

    getWoListState() {
        return this.woListState;
    }

    setCaReturning(caReturning) {
        this.caReturning = caReturning;
    }

    getCaReturning() {
        return this.caReturning;
    }

    getLanguageListFromServer() {
        return this.doPut('getLanguages', {});
    }

    updateLanguagePreferanceToDB(language) {
        let lang = {
            "language": language
        };
        let requestObj = { "loginId": this.getUser().getUserData().loginId, "language": JSON.stringify(lang) };
        return this.doPut('updateLanguagePreferance', requestObj);
    }

    getLanguagePreferanceFromDB(loginIdObj) {
        return this.doPut('getLanguagePreferance', loginIdObj, true);
    }

    setLanguage(lang) {
        // alert("ds  "+lang);
        this.languageObject = lang;
    }

    returnLanguage() {
        return this.languageObject;
    }

    updateLanguage(changes) {
        let langProperties = this.languageObject[0];
        if (changes && langProperties) {
            changes.forEach(({ key, label }) => {
                if (key && label) {
                    langProperties[key] = label;
                }
            });
        }
    }

    testConversion(params) {
        return this.doPut('conversion/testConvertFile', params);
    }

    getLanguage(language) {
        return this.doPut('iframe/getLangProps', language);
    }

    enableLanguages(language) {
        return this.doPut('setAvailableLanguages', language);
    }

    getEnabledLanguages(user) {
        return this.doPut('getLanguagePreferance', { "loginId": user });
    }

    changePassword(userInfo) {
        return this.doPut('changePassword', userInfo);
    }

    changeOtherPassword(userInfo) {
        return this.doPut('changeOtherUserPassword', userInfo);
    }

    validatePassword(params) {
        return this.doPut('validatePassword', params);
    }

    getBUObject(businessUnit) {
        return this.doPut("getBUObj", businessUnit);
    }

    getBUList(loginId) {
        return this.doPut('changeBU', loginId);
    }

    setDefaultBusinessUnit(BUInfo) {
        return this.doPut('setDefaultBU', BUInfo);
    }

    updateRequests(hideLoadPanel) {
        if (this.isUndefinedOrNull(hideLoadPanel) || (angular.isDefined(hideLoadPanel) && hideLoadPanel == false)) {
            this.xhr++;
            this.showLoadPanel();
        }
    }
    updateReponses(hideLoadPanel) {
        if (this.isUndefinedOrNull(hideLoadPanel) || (angular.isDefined(hideLoadPanel) && hideLoadPanel == false)) {
            this.xhr--;
            if (this.xhr < 0) {
                this.xhr = 0;
            }
            if (this.xhr == 0) {
                this.hideLoadPanel();
            }
        }
    }

    showLoadPanel() {
        $("#myLoadPanel").dxLoadPanel("instance").show();
    }

    hideLoadPanel() {
        $("#myLoadPanel").dxLoadPanel("instance").hide();
    }

    forceHideLoadingModal() {
        this.xhr = 0;
        this.updateReponses(false);
    }

    //Make the put a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
    doSyncPut(api, queryData, hideLoadPanel) {
        const url = this.API_BASE_URL + api;
        const queryJson = angular.toJson(queryData);
        $log.info('DataService::doSyncPut Url and parameters: ', [ url, queryData ]);
        this.updateRequests(hideLoadPanel);
        $.ajax({
            "type":     'PUT',
            "async":    true,
            "url":      url,
            "dataType": 'json',
            "headers":  {
                'Accept':       'application/json',
                'Content-Type': 'application/json'
            },
            "xhrFields": {
                "withCredentials": true
            },
            "data":    queryJson,
            "success": () => {
                this.updateReponses(hideLoadPanel);
                //return data;
            },
            "error": (xhr, status, error) => {
                $log.error('Server Request Error: ', error);
                this.updateReponses(hideLoadPanel);
                return error;
            }
        });
    }

    updateLoggedInUsers(api, bypassTime) {
        // this.updateRequests(hideLoadPanel);
        this.getDateCalibration().then(dateCalibration => {
            this.lastUserActivity = dateCalibration + new Date().getTime();
            if ((this.lastUserActivity - this.lastUserActivityUpdated < this.getUserActivityCheckInterval()) && !bypassTime) {
                return;
            }
            if (this.getUser() == undefined) {
                return;
            }
            if (this.getUser().getUserData() == undefined) {
                return;
            }
            if (this.getUser().getUserData().loginId == undefined) {
                return;
            }
            if ((this.getUser().getUserData().businessUnit == undefined)) {
                return;
            } else {
                let loginId = this.getUser().getUserData().loginId;
                let businessUnit = this.getUser().getUserData().businessUnit;
                let params = {
                    "loginId":      loginId,
                    "businessUnit": businessUnit,
                    "api":          api
                };
                let queryUrl = this.API_BASE_URL + "saveOrUpdateLoggedInUsers";
                let queryParams = angular.toJson(params);
                this.lastUserActivityUpdated = this.lastUserActivity;
                //$log.info('DataService::doPut Url and parameters: ', [ url, queryData ]);
                return HTTP.get(this).put(queryUrl, queryParams).then(data => {
                }, response => {
                    $log.error('Server Request Error: ', response);
                    $log.info('response: ', response.statusText);
                    if (response.status == 401 || response.statusText == 'Unauthorized') {
                        if (!this.vari || !this.vari[0]) {
                            this.vari = [];
                            this.vari.push({ "LOGIN_EXPIRED_RELOGIN": "Invalid login id or Password or Access" });
                        }
                        $('#loggedoutMessage').modal('show'); //Modal will redirect user to home.html
                    }
                });
            }
        });
    }

    getLastActivityTime (api) {
        let url = this.API_BASE_URL + "getLoggedInUsersList";
        if (this.getUser() && this.getUser().getUserData() && this.getUser().getUserData().loginId && this.getUser().getUserData().businessUnit) {
            let loginId = this.getUser().getUserData().loginId;
            let businessUnit = this.getUser().getUserData().businessUnit;
            let params = {
                "loginId":      loginId,
                "businessUnit": businessUnit,
                "api":          api,
                "showAllBu":    true
            };
            let queryJson = angular.toJson(params);
            return HTTP.get(this).put(url, queryJson).then(data => {
                let actualLastActive = this.lastUserActivity;
                data.data.loggedInUsersList.forEach(item => {
                    if (item.loginId == this.getUser().getUserData().loginId) {
                        let lastActive = new Date(item.lastActive).getTime();
                        if (lastActive > actualLastActive) {
                            actualLastActive = lastActive;
                        }
                    }
                });
                return actualLastActive;
            }, response => {
                $log.error('Server Request Error: ', response);
                $log.info('response: ', response.statusText);
                if (response.status == 401 || response.statusText == 'Unauthorized') {
                    if (!this.vari || !this.vari[0]) {
                        this.vari = [];
                        this.vari.push({ "LOGIN_EXPIRED_RELOGIN": "Invalid login id or Password or Access" });
                    }
                    $('#loggedoutMessage').modal('show'); //Modal will redirect user to home.html
                }
                return null;
            });
        } else {
            return Promise.resolve(null);
        }
    }

    pollForLoggedInUsers (api) {
        this.pollForLoggedInUsersTimeout = setTimeout(() => {
            this.getLastActivityTime(api).then(time => {
                if (time != null) {
                    if (time > this.lastUserActivity) {
                        this.lastUserActivity = time;
                        this.updateSessionTimout();
                    }
                    this.pollForLoggedInUsers(api);
                } else {
                    clearTimeout(this.pollForLoggedInUsersTimeout);
                    this.pollForLoggedInUsersTimeout = null;
                }
            });
        }, this.getUserActivityCheckInterval());
    }

    doPut(api, queryData, hideLoadPanel, customHeader) {
        const url = this.API_BASE_URL + api;
        const queryJson = angular.toJson(queryData);
        //if (api === 'traceableConfiguration/configurationApplyChanges')
        //    debugger;
        this.updateLoggedInUsers("ServiceCall");
        let ms = new Date().getTime();
        $log.info('DataService::doPut Url and parameters: ', [ url, queryData ]);
        this.updateRequests(hideLoadPanel);
        this.detectNewUserLogin();
        if (!customHeader) customHeader = {};
        return HTTP.get(this).put(url, queryJson, customHeader).then(data => {
            $log.info('DataService::doPut Url and ms: ', [ url, new Date().getTime() - ms ]);
            this.updateReponses(hideLoadPanel);
            this.updateSessionTimout();
            if (!this.pollForLoggedInUsersTimeout) {
                this.pollForLoggedInUsers("ServiceCall");
            }
            return data;
        }, response => {
            $log.error('Server Request Error: ', response);
            $log.info('response: ', response.statusText);
            if (response.status == 401 || response.statusText == 'Unauthorized') {
                if (!this.vari || !this.vari[0]) {
                    this.vari = [];
                    this.vari.push({ "LOGIN_EXPIRED_RELOGIN": "Invalid login id or Password or Access" });
                }
                $('#loggedoutMessage').modal('show'); //Modal will redirect user to home.html
            }
            this.updateReponses(hideLoadPanel);
            return Q.get(this).reject(response);
        });
    }

    updateSessionTimout(inactiveUserTime = null) {
        clearTimeout(this.sessionTimeout);
        if (this.getUser() && this.getUser().getUserData() && this.getUser().getUserData().setupObj) {
            if (inactiveUserTime == null) {
                inactiveUserTime = 1000 * 60 * (this.getInactiveUserTime() - .5);
            }
            this.sessionTimeout = setTimeout(() => {
                this.getLastActivityTime("ServiceCall").then(time => {
                    if (time == null || time <= (this.lastUserActivity + 1000)) {
                        $('#timeoutWarning').modal('show');
                    } else if (time != null) {
                        this.lastUserActivity = time;
                        this.getDateCalibration().then(dateCalibration => {
                            let currentTime = new Date().getTime() + dateCalibration;
                            this.updateSessionTimout((1000 * 60 * (this.getInactiveUserTime() - .5)) - (currentTime - time));
                        });
                    }
                });
            }, inactiveUserTime);
        }
    }

    // If inactive user time is set to 0 in DB then get the default inactive user time (120 minutes)
    getInactiveUserTime() {
        let inactiveUserTime = 120;
        let dbInactiveUserTime = this.getUser().getUserData().setupObj.inactiveUserTime;
        if (dbInactiveUserTime && dbInactiveUserTime > 0) {
            inactiveUserTime = dbInactiveUserTime;
        }
        return inactiveUserTime;
    }

    doGet(api, queryData, hideLoadPanel) {
        const url = this.API_BASE_URL + api;
        $log.info('DataService::doGet and parameters: ', [ url, queryData ]);
        this.updateRequests(hideLoadPanel);

        $.ajax({
            "type":     'GET',
            "async":    false,
            "url":      url,
            "dataType": 'json',
            "params":   {
                "dmsn":         queryData.dmsn,
                "docRev":       queryData.docRev,
                "filename":     queryData.filename,
                "businessUnit": queryData.businessUnit
            },
            "headers": {
                'Accept':       'application/json',
                'Content-Type': 'application/json'
            },
            "xhrFields": {
                "withCredentials": true
            },
            //data: queryJson,
            "success": () => {
                this.updateReponses(hideLoadPanel);
                return data;
            },
            "error": (xhr, status, error) => {
                $log.error('Server Request Error: ', error);
                this.updateReponses(hideLoadPanel);
                return error;
            }
        });
    }

    doGetFromExternalUrl(api, queryData, hideLoadPanel) {
        const url = api + '?' + $.param(queryData);
        $log.info('DataService::doGet and parameters: ', [ url, queryData ]);
        this.updateRequests(hideLoadPanel);
        const queryJson = angular.toJson(queryData);
        return HTTP.get(this).get(url, queryJson).then(data => {
            this.updateReponses(hideLoadPanel);
            return data.data;
        }, response => {
            $log.error('Server Request Error: ', response);
            $log.info('response: ', response.statusText);
            if (response.status == 401 || response.statusText == 'Unauthorized') {
                $('#loggedoutMessage').modal('show'); //Modal will redirect user to home.html
            }
            this.updateReponses(hideLoadPanel);
            return Q.get(this).reject(response);
        });
    }

    doGet2(api, queryData, hideLoadPanel) {
        const url = this.API_BASE_URL + api;
        const queryJson = angular.toJson(queryData);
        //if (api === 'traceableConfiguration/configurationApplyChanges')
        //    debugger;
        $log.info('DataService::doGet2 Url and parameters: ', [ url, queryData ]);
        this.updateRequests(hideLoadPanel);
        this.detectNewUserLogin();
        return HTTP.get(this).get(url, queryJson).then(data => {
            this.updateReponses(hideLoadPanel);
            return data;
        }, response => {
            $log.error('Server Request Error: ', response);
            $log.info('response: ', response.statusText);
            if (response.status == 401 || response.statusText == 'Unauthorized') {
                $('#loggedoutMessage').modal('show'); //Modal will redirect user to home.html
            }
            this.updateReponses(hideLoadPanel);
            return Q.get(this).reject(response);
        });
    }
    /*
        var promise = HTTP.get(this).put(url, queryData).then( result => {

            if(!angular.isObject(result) || !angular.isDefined(result.message)
            || angular.equals(result.message,'Service failed due to unexpected exception.')){
                throw 'Error executing put '+url+' with parameters '+angular.fromJson(queryData)+', ERROR: ',angular.fromJson(result);
            }

            //return the result that will get picked up in the callers "then"
            return result;
        });

        //return the promise
        return promise;
    */

    doPost(api, queryData, hideLoadPanel) {
        const url = this.API_BASE_URL + api;
        const queryJson = angular.toJson(queryData);
        //if (api === 'traceableConfiguration/configurationApplyChanges')
        //    debugger;
        $log.info('DataService::doPost Url and parameters: ', [ url, queryData ]);
        this.updateRequests(hideLoadPanel);
        this.detectNewUserLogin();
        return HTTP.get(this).post(url, queryJson).then(data => {
            this.updateReponses(hideLoadPanel);
            return data;
        }, response => {
            $log.error('Server Request Error: ', response);
            $log.info('response: ', response.statusText);
            if (response.status == 401 || response.statusText == 'Unauthorized') {
                $('#loggedoutMessage').modal('show'); //Modal will redirect user to home.html
            }
            this.updateReponses(hideLoadPanel);
            return Q.get(this).reject(response);
        });
        /*
        var promise = HTTP.get(this).put(url, queryData).then( result => {

            if(!angular.isObject(result) || !angular.isDefined(result.message)
            || angular.equals(result.message,'Service failed due to unexpected exception.')){
                throw 'Error executing put '+url+' with parameters '+angular.fromJson(queryData)+', ERROR: ',angular.fromJson(result);
            }

            //return the result that will get picked up in the callers "then"
            return result;
        });

        //return the promise
        return promise;
    */
    }

    uploadFileMultipart(api, file, additionalFormAttributes, fileAttributeName, hideLoadPanel) {
        const url = this.API_BASE_URL + api;
        this.updateLoggedInUsers("ServiceCall");

        let ms = new Date().getTime();
        $log.info('DataService::uploadFileMultipart Url and parameters: ', [ url ]);

        this.updateRequests(hideLoadPanel);
        this.detectNewUserLogin();
        fileAttributeName = fileAttributeName ? fileAttributeName : "file";
        let formData = new FormData();
        let ignoredFields = [ fileAttributeName ];
        if (file) { // only send file when file exist, otherwise sending null will give exception
            formData.append(fileAttributeName, file);
        }

        if (additionalFormAttributes &&  Object.keys(additionalFormAttributes).length) {
            for (let key in additionalFormAttributes) {
                if (ignoredFields.indexOf(key) == -1 && additionalFormAttributes[key] != null) {
                    formData.append(key, additionalFormAttributes[key]);
                }
            }
        }

        return HTTP.get(this)({
            "url":     this.API_BASE_URL + api,
            "headers": { "Content-Type": undefined },
            "data":    formData,
            "method":  "POST"
        }).then(data => {
            $log.info('DataService::uploadFileMultipart Url and ms: ', [ url, new Date().getTime() - ms ]);
            this.updateReponses(hideLoadPanel);
            return data;
        }, response => {
            $log.error('Server Request Error: ', response);
            $log.info('response: ', response.statusText);
            if (response.status == 401 || response.statusText == 'Unauthorized') {
                $('#loggedoutMessage').modal('show'); //Modal will redirect user to home.html
            }
            this.updateReponses(hideLoadPanel);
            return Q.get(this).reject(response);
        });
    }

    //Convert date object into detailed date string (mm/dd/yyy hh:mm:ss)
    dateToFrmtDate(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            let frmtDate = (month + '/' + day + '/' + year);
            return frmtDate;
        } else {
            return null;
        }
    }

    //Convert date object into detailed date string (mm/dd/yyy hh:mm:ss)
    dateToFrmtDateDetailed(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring(0, pad.length - str.length) + str;
            let amOrPm = hours >= 12 ? ' pm' : ' am';

            let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            return frmtDate;
        } else {
            return null;
        }
    }

    /** Convert string date into javascript object */
    frmtDateToDate(strDate, ignoreSeconds) {
        if (strDate) {
            let date = new Date(strDate);
            if (ignoreSeconds) {
                date.setSeconds(0);
            }
            return date;
        } else {
            return null;
        }
    }

    //    @RequestMapping(value = "/memo", method = RequestMethod.PUT)
    //public @ResponseBody MemoResponseDTO receivingCorrectiveAction(@RequestBody MemoRequestDTO req) {
    getMemo(memoRequestDto) {
        if (this.isUndefinedOrNull(memoRequestDto.businessUnit)) {
            throw 'getMemo::memoRequestDto missing businessUnit';
        }
        if (this.isUndefinedOrNull(memoRequestDto.moduleType)) {
            throw 'getMemo::memoRequestDto missing moduleType';
        }
        if (this.isUndefinedOrNull(memoRequestDto.rStatus)) {
            throw 'getMemo::memoRequestDto missing rStatus';
        }
        if (this.isUndefinedOrNull(memoRequestDto.mtsn)) {
            //throw 'getMemo::memoRequestDto missing mtsn';
            memoRequestDto.mtsn = 0;
        }

        return this.doPut('memo', memoRequestDto, true);
    }
    //    @RequestMapping(value = "/memoAudit", method = RequestMethod.PUT)
    //public @ResponseBody MemoResponseDTO getMemoAudit(@RequestBody MemoRequestDTO req) {
    getMemoAudit(memoRequestDto) {
        if (this.isUndefinedOrNull(memoRequestDto.businessUnit)) {
            throw 'getMemo::memoRequestDto missing businessUnit';
        }
        if (this.isUndefinedOrNull(memoRequestDto.moduleType)) {
            throw 'getMemo::memoRequestDto missing moduleType';
        }
        if (this.isUndefinedOrNull(memoRequestDto.mtsn)) {
            //throw 'getMemo::memoRequestDto missing mtsn';
            memoRequestDto.mtsn = 0;
        }

        return this.doPut('memoAudit', memoRequestDto, true);
    }

    // rjw : Unused
    // getNonConformanceReassignPersonOrApprovalGroup(queryData) {
    //     return this.doPut('findPersonOrApprGrp', queryData);
    // }
    getSerialDispositionFail(params) {
        return this.doPut('serial/dispositionFail', params);
    }

    getIPTypeList() {
        return this.doPut('IPTypeList');
    }

    getIpInspectList(params) {
        return this.doPut('IPInspectList', params);
    }

    getIpInspectionListing() {
        return this.doPut('IPInspectionListing', this.getUser().getUserData());
    }

    queryIPInspectList(params) {
        return this.doPut('ip/queryIPInspectList', params);
    }

    getWorkOrderSerialList(params) {
        return this.doPut('ip/woSerialList', params);
    }

    getCommonCriteriaLookup() {
        return this.doPut('commonCriteriaLookup', this.getUser().getUserData());
    }
    getSingleCommonCriteriaLookup(qryParms) {
        return this.doPut('singleCommonCriteriaLookup', qryParms);
    }
    getTcListing(qryParms) {
        return this.doPut('getTraceableConfigurationList', qryParms);
    }

    applyDmTemplate(params) {
        return this.doPut('dm/applyTemplate', params);
    }

    findDmTemplateList(params) {
        return this.doPut('find/dmTemplates', params);
    }

    findDmDocumentList(params) {
        return this.doPut('find/dmDocuments', params);
    }

    getIpInspectionDetails(qryParms) {
        return this.doPut('ip/inspectDetail', qryParms);
    }

    getIpSetup(qryParms) {
        return this.doPut('ip/setup', qryParms);
    }

    createIpRecord(params) {
        return this.doPut('ip/create', params);
    }

    updateIpRecord(params) {
        return this.doPut('ip/update', params);
    }

    updateIpKeyData(params) {
        return this.doPut('ip/modifyKeyData', params);
    }

    deleteIpRecord(params) {
        return this.doPut("IPInspection/deleteIpRecord", params);
    }

    getAutoFillingInspectionProcessCodes(params) {
        return this.doPut('ip/getAutoFillingInspectionProcessCodes', params);
    }

    findFaiIpRecords(params) {
        return this.doPut('ip/findFaiRecord', params);
    }

    getIpGlobalSetupParam(params) {
        return this.doPut('ipsetup/getIpSetup', params);
    }

    getIpGlobalParamsHistoryList(params) {
        return this.doPut('ipsetup/getIpSetupHistoryList', params);
    }

    saveUpdateIpSetupRecord(params) {
        return this.doPut('ipsetup/saveUpdateIpSetup', params);
    }

    //Ip Type Setup Start

    saveIpdateDeleteIpType(params) {
        return this.doPut('ip/saveIpdateDeleteIpType', params);
    }

    getIpTypeHistoryList(params) {
        return this.doPut('ip/getIpTypeHistoryList', params);
    }

    getTraceHistoryList(params) {
        return this.doPut('ip/getTraceHistoryList', params);
    }

    //Ip Type Setup Start End

    queryIpCommonCriteria(params) {
        return this.doPut('find/queryIpCommonCriteriaList', params);
    }

    getAqlSampleList(params) {
        return this.doPut('getAqlSampleList', params);
    }

    getTcSetup(qryParms) {
        return this.doPut('traceableConfiguration/setup', qryParms);
    }
    getTcDetail(qryParms) {
        return this.doPut('traceableConfiguration/get', qryParms);
    }
    getDrillUpDetails(qryParms) {
        return this.doPut('traceableConfiguration/drillUp', qryParms);
    }
    getTcDetailDropdowns(qryParms) {
        return this.doPut('traceableConfiguration/getPickListValues', qryParms);
    }
    getViewConfiguation(qryParms) {
        return this.doPut('viewTracableConfiguration', qryParms);
    }
    getCheckDeviceApproval(qryParms) {
        return this.doPut('checkDeviceApproval', qryParms);
    }
    getapproveDeviceApproval(qryParms) {
        return this.doPut('approveDeviceApproval', qryParms);
    }
    getIpInspectionDetailsMemo(qryParms) {
        return this.doPut('IPInspection/memotext', qryParms, true);
    }

    getOperation(qryParms) {
        return this.doPut('getOperationCode', qryParms);
    }

    getSupplierFromReceiver(params) {
        return this.doPut('testInspect/getSupplierFromReceiver', params, false);
    }
    getSupplierSiteCodes(params) {
        return this.doPut('testInspect/getSupplierSiteCodes', params, false);
    }
    getTestInspectList(qryParms) {
        return this.doPut('testinspect/gettestinspectlist', qryParms);
    }

    getTestInspectionSetup(params) {
        return this.doPut('testInspect/getTestInspectSetup', params);
    }

    getDefectCodeListByOperation(params) {
        return this.doPut('testInspect/getDefectCodeListByOperation', params);
    }

    getTestInspectSerialAssign(params) {
        return this.doPut('testInspect/getTestInspectSerialAssign', params);
    }

    checkTcLlDups(qryParms) {
        return this.doPut('traceableConfiguration/checkDupSNPNinLL', qryParms);
    }
    checkPartNumber(qryParms) {
        return this.doPut('validatePartNumber ', qryParms);
    }
    validateLowerLevel(qryParms) {
        return this.doPut('traceableConfiguration/validateLowerLevel', qryParms);
    }
    getStandardRemarkData(moduleType) {
        const params = {
            "businessUnit":       this.getUser().getUserData().businessUnit,
            "masterBusinessUnit": this.getUser().getUserData().masterBusinessUnit,
            "module":             moduleType
        };
        return this.doPut('getStandardRemarks', params);
    }
    getGStandardText(params) {
        return this.doPut('getStandardRemarks', params);
    }
    getStandardRemarkMemo(qryParms) {
        return this.doPut('memo', qryParms, true);
    }
    getIPInstructionsTextList(qryParms) {
        return this.doPut('IPInspection/instructionslist', qryParms);
    }
    //mwi 4/14/16 ID#31946
    getIpToolUsage(ipsn, critCode) {
        const params = {
            "businessUnit": this.getUser().getUserData().businessUnit,
            "ipsn":         ipsn,
            "critCode":     critCode
        };
        return this.doPut('getIpToolUsage', params, true);
    }
    login(loginId, businessUnit) {
        window.localStorage.removeItem('ssoapproverlogin');
        window.localStorage.removeItem('moduleSn');
        window.localStorage.removeItem('ncType');
        window.localStorage.removeItem('businessUnit');
        window.localStorage.removeItem('groupId');
        window.localStorage.removeItem('responsibleForAppr');
        window.localStorage.removeItem('ncApprPk');
        window.localStorage.removeItem('asmntOrder');
        window.localStorage.removeItem('revision');
        window.localStorage.removeItem('markNoNaAppr');
        window.localStorage.removeItem('apprGroup');
        window.localStorage.removeItem('userChanged');
        window.localStorage.removeItem('approvalStatus');
        window.localStorage.removeItem('moduleName');
        window.localStorage.removeItem('dmApprPk');
        window.localStorage.removeItem('docRev');
        window.localStorage.removeItem('approvedBy');
        window.localStorage.removeItem('presp');
        window.localStorage.removeItem('asmntOrder');
        window.localStorage.removeItem('approvalStatus');
        window.localStorage.removeItem('isNew');
        window.localStorage.removeItem('groupId');
        window.localStorage.removeItem('caType');
        window.localStorage.removeItem('caWhoResp');
        window.localStorage.removeItem('caApprPk');
        window.localStorage.removeItem('isInsert');
        window.localStorage.removeItem('chsn');
        window.localStorage.removeItem('chType');
        window.localStorage.removeItem('chWhoResp');
        window.localStorage.removeItem('chApprPk');
        window.localStorage.removeItem('password');
        window.localStorage.removeItem('newpassword');
        window.localStorage.removeItem('confirmpassword');
        window.localStorage.removeItem('chgPwNextLogin');
        window.localStorage.removeItem('loginIdToChangePassword');
        window.localStorage.removeItem('loginIdModify');
        window.localStorage.removeItem('ncNumber');
        return this.doPut('iframe/login', { "loginId": loginId, "businessUnit": businessUnit });
    }
    logout(loginId, businessUnit, loginSessionID, sync) {
        window.localStorage.removeItem('ssoapproverlogin');
        window.localStorage.removeItem('moduleSn');
        window.localStorage.removeItem('ncType');
        window.localStorage.removeItem('businessUnit');
        window.localStorage.removeItem('groupId');
        window.localStorage.removeItem('responsibleForAppr');
        window.localStorage.removeItem('ncApprPk');
        window.localStorage.removeItem('asmntOrder');
        window.localStorage.removeItem('revision');
        window.localStorage.removeItem('markNoNaAppr');
        window.localStorage.removeItem('apprGroup');
        window.localStorage.removeItem('userChanged');
        window.localStorage.removeItem('approvalStatus');
        window.localStorage.removeItem('moduleName');
        window.localStorage.removeItem('dmApprPk');
        window.localStorage.removeItem('docRev');
        window.localStorage.removeItem('approvedBy');
        window.localStorage.removeItem('presp');
        window.localStorage.removeItem('asmntOrder');
        window.localStorage.removeItem('approvalStatus');
        window.localStorage.removeItem('isNew');
        window.localStorage.removeItem('groupId');
        window.localStorage.removeItem('caType');
        window.localStorage.removeItem('caWhoResp');
        window.localStorage.removeItem('caApprPk');
        window.localStorage.removeItem('isInsert');
        window.localStorage.removeItem('chsn');
        window.localStorage.removeItem('chType');
        window.localStorage.removeItem('chWhoResp');
        window.localStorage.removeItem('chApprPk');
        window.localStorage.removeItem('password');
        window.localStorage.removeItem('newpassword');
        window.localStorage.removeItem('confirmpassword');
        window.localStorage.removeItem('chgPwNextLogin');
        window.localStorage.removeItem('loginIdToChangePassword');
        window.localStorage.removeItem('loginIdModify');
        window.localStorage.removeItem('ncNumber');
        if (sync) { //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut('iframe/logout', { "loginId": loginId, "businessUnit": businessUnit, "loginSessionID": loginSessionID });
        } else {
            return this.doPut('iframe/logout', { "loginId": loginId, "businessUnit": businessUnit, "loginSessionID": loginSessionID });
        }
    }
    springLogout(sync) {
        window.localStorage.removeItem('ssoapproverlogin');
        window.localStorage.removeItem('moduleSn');
        window.localStorage.removeItem('ncType');
        window.localStorage.removeItem('businessUnit');
        window.localStorage.removeItem('groupId');
        window.localStorage.removeItem('responsibleForAppr');
        window.localStorage.removeItem('ncApprPk');
        window.localStorage.removeItem('asmntOrder');
        window.localStorage.removeItem('revision');
        window.localStorage.removeItem('markNoNaAppr');
        window.localStorage.removeItem('apprGroup');
        window.localStorage.removeItem('userChanged');
        window.localStorage.removeItem('approvalStatus');
        window.localStorage.removeItem('moduleName');
        window.localStorage.removeItem('dmApprPk');
        window.localStorage.removeItem('docRev');
        window.localStorage.removeItem('approvedBy');
        window.localStorage.removeItem('presp');
        window.localStorage.removeItem('asmntOrder');
        window.localStorage.removeItem('approvalStatus');
        window.localStorage.removeItem('isNew');
        window.localStorage.removeItem('groupId');
        window.localStorage.removeItem('caType');
        window.localStorage.removeItem('caWhoResp');
        window.localStorage.removeItem('caApprPk');
        window.localStorage.removeItem('isInsert');
        window.localStorage.removeItem('chsn');
        window.localStorage.removeItem('chType');
        window.localStorage.removeItem('chWhoResp');
        window.localStorage.removeItem('chApprPk');
        window.localStorage.removeItem('password');
        window.localStorage.removeItem('newpassword');
        window.localStorage.removeItem('confirmpassword');
        window.localStorage.removeItem('chgPwNextLogin');
        window.localStorage.removeItem('loginIdToChangePassword');
        window.localStorage.removeItem('loginIdModify');
        window.localStorage.removeItem('ncNumber');
        if (sync) { //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            this.doSyncPut('j_spring_security_logout', {});
        } else {
            return this.doPut('j_spring_security_logout', {});
        }
    }
    deleteLoggedInUsers(loginId, businessUnit, sync) {
        window.localStorage.removeItem('ssoapproverlogin');
        window.localStorage.removeItem('moduleSn');
        window.localStorage.removeItem('ncType');
        window.localStorage.removeItem('businessUnit');
        window.localStorage.removeItem('groupId');
        window.localStorage.removeItem('responsibleForAppr');
        window.localStorage.removeItem('ncApprPk');
        window.localStorage.removeItem('asmntOrder');
        window.localStorage.removeItem('revision');
        window.localStorage.removeItem('markNoNaAppr');
        window.localStorage.removeItem('apprGroup');
        window.localStorage.removeItem('userChanged');
        window.localStorage.removeItem('approvalStatus');
        window.localStorage.removeItem('moduleName');
        window.localStorage.removeItem('dmApprPk');
        window.localStorage.removeItem('docRev');
        window.localStorage.removeItem('approvedBy');
        window.localStorage.removeItem('presp');
        window.localStorage.removeItem('asmntOrder');
        window.localStorage.removeItem('approvalStatus');
        window.localStorage.removeItem('isNew');
        window.localStorage.removeItem('groupId');
        window.localStorage.removeItem('caType');
        window.localStorage.removeItem('caWhoResp');
        window.localStorage.removeItem('caApprPk');
        window.localStorage.removeItem('isInsert');
        window.localStorage.removeItem('chsn');
        window.localStorage.removeItem('chType');
        window.localStorage.removeItem('chWhoResp');
        window.localStorage.removeItem('chApprPk');
        window.localStorage.removeItem('password');
        window.localStorage.removeItem('newpassword');
        window.localStorage.removeItem('confirmpassword');
        window.localStorage.removeItem('chgPwNextLogin');
        window.localStorage.removeItem('loginIdToChangePassword');
        window.localStorage.removeItem('loginIdModify');
        window.localStorage.removeItem('ncNumber');
        let params = {
            "loginId":      loginId,
            "businessUnit": businessUnit
        };
        //return this.doSyncPut('/deleteLoggedInUsers', params);
        if (sync) { //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut('deleteLoggedInUsers', params);
        } else {
            return this.doPut('deleteLoggedInUsers', params);
        }
    }

    loginSuccess(loginId, businessUnit) {
        let params = {
            "loginId":      loginId,
            "businessUnit": businessUnit
        };
        return this.doPut('loginSuccess', params);
    }

    setServerIpAddress(ipAddress) {
        this.serverIpAddress = ipAddress;
    }

    getServerIpAddress() {
        return this.serverIpAddress;
    }
    // Start NonconformanceClosureController

    //Start NcDispositionManagerController

    //@RequestMapping(value = "/getDispositionManagerData", method = RequestMethod.PUT)
    //public List<NonconformanceDispositionManagerDTO> getDispositionManagerData(@RequestBody NonconformanceGetRequestDTO request){
    getDispositionManagerData(nonconformanceGetRequestDTO) {
        if (nonconformanceGetRequestDTO.businessUnit
            && nonconformanceGetRequestDTO.loginId
            && nonconformanceGetRequestDTO.ncsn) {
            return this.doPut('getDispositionManagerData', nonconformanceGetRequestDTO);
        } else {
            $log.error('missing parameter in getDispositionManagerData', nonconformanceGetRequestDTO);
            throw 'missing parameter in getDispositionManagerData';
        }
    }

    //@RequestMapping(value = "/getDispositionManagerAuditData", method = RequestMethod.PUT)
    //public List<NonconformanceDispositionManagerDTO> getDispositionManagerAuditData(@RequestBody NonconformanceGetRequestDTO request){
    getDispositionManagerAuditData(nonconformanceGetRequestDTO) {
        if (nonconformanceGetRequestDTO.businessUnit
            && nonconformanceGetRequestDTO.loginId
            && nonconformanceGetRequestDTO.ncsn) {
            return this.doPut('getDispositionManagerAuditData', nonconformanceGetRequestDTO);
        } else {
            $log.error('missing parameter in getDispositionManagerAuditData', nonconformanceGetRequestDTO);
            throw 'missing parameter in getDispositionManagerAuditData';
        }
    }

    //@RequestMapping(value = "/insertDispositionManagerData", method = RequestMethod.PUT)
    //public List<NonconformanceDispositionManagerDTO> insertDispositionManagerData(@RequestBody NcDispositionManagerSaveRequestDTO request){
    insertDispositionManagerData(ncDispositionManagerSaveRequestDTO) {
        return this.doPut('insertDispositionManagerData', ncDispositionManagerSaveRequestDTO);
    }

    //@RequestMapping(value = "/saveDispositionManagerData", method = RequestMethod.PUT)
    //public List<NonconformanceDispositionManagerDTO> saveDispositionManagerData(@RequestBody NcDispositionManagerSaveRequestDTO request){
    saveDispositionManagerData(ncDispositionManagerSaveRequestDTO, cleanup) {
        if (cleanup) { //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut('saveDispositionManagerData/cleanup', ncDispositionManagerSaveRequestDTO); //cleanup performs closureSave, unlock and logout.
        } else {
            return this.doPut('saveDispositionManagerData', ncDispositionManagerSaveRequestDTO);
        }
    }

    //@RequestMapping(value = "/updateDispositionManagerData", method = RequestMethod.PUT)
    //public List<NonconformanceDispositionManagerDTO> updateDispositionManagerData(@RequestBody NcDispositionManagerSaveRequestDTO request){
    updateDispositionManagerData(ncDispositionManagerSaveRequestDTO) {
        return this.doPut('updateDispositionManagerData', ncDispositionManagerSaveRequestDTO);
    }

    //@RequestMapping(value = "/updateDispositionLine", method = RequestMethod.PUT)
    //public List<NonconformanceDispositionManagerDTO> updateDispositionLine(@RequestBody NcDispositionManagerSaveRequestDTO request){
    updateDispositionLine(ncDispositionManagerSaveRequestDTO) {
        return this.doPut('updateDispositionLine', ncDispositionManagerSaveRequestDTO);
    }

    //@RequestMapping(value = "/insertDisposition", method = RequestMethod.PUT)
    //public Boolean insertDisposition(@RequestBody NcDispositionManagerDispositionSaveRequestDTO request){
    insertDisposition(ncDispositionManagerSaveRequestDTO) {
        return this.doPut('insertDisposition', ncDispositionManagerSaveRequestDTO);
    }

    //Stop NcDispositionManagerController

    //@RequestMapping(value = "/getNonconformanceClosureInfo", method = RequestMethod.PUT)
    //public NonconformCloseResponseDTO getNonconformanceClosureInfo(@RequestBody NonconformCloseRequestDTO request){
    nonconformanceClosureGet(nonconformCloseRequestDto) {
        if (nonconformCloseRequestDto.businessUnit
            && nonconformCloseRequestDto.loginId
            && nonconformCloseRequestDto.ncNumber
            && nonconformCloseRequestDto.securityGroups) {
            return this.doPut('getNonconformanceClosureInfo', nonconformCloseRequestDto);
        } else {
            $log.error('missing parameter in getNonconformanceClosureInfo', nonconformCloseRequestDto);
            throw 'missing parameter in getNonconformanceClosureInfo';
        }
    }

    //@RequestMapping(value = "/nonconformanceClosureSave", method = RequestMethod.PUT)
    //public NonconformCloseSaveResponseDTO nonconformanceClosureSave(@RequestBody NonconformCloseSaveRequestDTO request){
    nonconformanceClosureSave(nonconformCloseSaveRequestDto, cleanup) {
        if (cleanup) { //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut('nonconformanceClosureCleanup', nonconformCloseSaveRequestDto); //cleanup performs closureSave, unlock and logout.
        } else {
            return this.doPut('nonconformanceClosureSave', nonconformCloseSaveRequestDto);
        }
    }

    //@RequestMapping(value = "/processToClose", method = RequestMethod.PUT)
    //public NonconformProcessToCloseResponseDTO processToClose(@RequestBody NonconformProcessToCloseRequestDTO request){
    NonconformanceClosureProcessToClose(nonconformProcessToCloseRequestDto) {
        return this.doPut('processToClose', nonconformProcessToCloseRequestDto);
    }

    // Stop NonconformanceClosureController

    // Start NonconformanceController
    //@RequestMapping(value = "/Nonconformances/CreateFromLinked", method = RequestMethod.PUT)
    //public @ResponseBody NonconformanceDTO createNonconformanceFromLinked(@RequestBody NonconformanceLinkedCreateRequestDTO aRequest) {
    nonconformanceCreateFromLinked(request) {
        return this.doPut('Nonconformances/CreateFromLinked', request);
    }

    //@RequestMapping(value = "/Nonconformances/Create", method = RequestMethod.PUT)
    //public @ResponseBody NonconformanceDTO createNonconformance(@RequestBody NonconformanceDTO aRequest) {
    nonconformanceCreate(request) {
        return this.doPut('Nonconformances/Create', request);
    }

    ncMultiCreate(request) {
        return this.doPut('nc/multicreate', request);
    }

    //@RequestMapping(value = "/Nonconformances/Update", method = RequestMethod.PUT)
    //public @ResponseBody NonconformanceDTO updateNonconformance(@RequestBody NonconformanceDTO aRequest) {
    nonconformanceUpdate(request, cleanup) {
        if (cleanup) { //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut('Nonconformances/cleanup', request); //cleanup performs save (update), unlock and logout.
        } else {
            return this.doPut('Nonconformances/Update', request);
        }
    }

    //@RequestMapping(value = "/Nonconformances/Get", method = RequestMethod.PUT)
    //public @ResponseBody NonconformanceDTO getNonconformance(@RequestBody NonconformanceGetRequestDTO aRequest) {
    getNonConformance(request) {
        return this.doPut('Nonconformances/Get', request);
    }

    //@RequestMapping(value = "/Nonconformances/Lock", method = RequestMethod.PUT)
    //public @ResponseBody RecordLockingResponseDTO lockNonconformance(@RequestBody NonconformanceGetRequestDTO aRequest) {
    nonconformanceLock(nonconformanceGetRequestDto) {
        return this.doPut('Nonconformances/Lock', nonconformanceGetRequestDto, true);
    }

    recordLockStatus(recordLockRequestDto) {
        return this.doPut('recordLockStatus', recordLockRequestDto);
    }

    recordLockStatusWithValue(recordLockRequestDto) {
        return this.doPut('recordLockStatusWithValue', recordLockRequestDto);
    }

    updateRecordLockWithNewSession(params) {
        return this.doPut("updateRecordLockWithNewSession", params);
    }

    //@RequestMapping(value = "/Nonconformances/Unlock", method = RequestMethod.PUT)
    //public @ResponseBody RecordLockingResponseDTO unlockNonconformance(@RequestBody NonconformanceGetRequestDTO aRequest) {
    nonconformanceUnlock(nonconformanceGetRequestDto) {
        return this.doPut('Nonconformances/Unlock', nonconformanceGetRequestDto);
    }

    // rjw 4/30/18 - Unused? NC is using the dataservice nonconformanceProcessToNextStatus
    //@RequestMapping(value = "/Nonconformances/ProcessToNextStatus", method = RequestMethod.PUT)
    //public @ResponseBody NonconformanceDTO processToNextStatus(@RequestBody NonconformanceDTO aRequest) {
    nonconformanceProcessToNextStatus(request) {
        return this.doPut('Nonconformances/ProcessToNextStatus', request);
    }

    //@RequestMapping(value = "/Nonconformances/getNcType", method = RequestMethod.PUT)
    //public @ResponseBody NcType getNcType(@RequestBody NcTypeRequestDTO aRequest) {
    nonconformanceGetNcType(request) {
        return this.doPut('Nonconformances/getNcType', request);
    }

    //@RequestMapping(value = "/Nonconformances/DefectCodes", method = RequestMethod.PUT)
    //public @ResponseBody List<DefectCodeResponseDTO> getDefectCodes(@RequestBody SimpleCodeRequestDTO aRequest) {
    nonconformanceDefectCodes(request) {
        return this.doPut('Nonconformances/DefectCodes', request);
    }

    //@RequestMapping(value = "/Nonconformances/DispositionCodes", method = RequestMethod.PUT)
    //public @ResponseBody List<DispositionCodeResponseDTO> getDispositionCodes(@RequestBody SimpleCodeRequestDTO aRequest) {
    nonconformanceDispositionCodes(request) {
        return this.doPut('Nonconformances/DispositionCodes', request);
    }

    //@RequestMapping(value = "/Nonconformances/DefectLocations", method = RequestMethod.PUT)
    //public @ResponseBody List<DefectLocationResponseDTO> getDefectLocations(@RequestBody SimpleCodeRequestDTO aRequest) {
    nonconformanceDefectLocations(request) {
        return this.doPut('Nonconformances/DefectLocations', request);
    }

    //@RequestMapping(value = "/PortalNonconformances", method = RequestMethod.PUT)
    //public @ResponseBody List<PortalNonconformanceResponseDTO> getPortalNonconformances(@RequestBody PortalRequestDTO req){
    nonconformancePortalNonconformances() {
        throw 'notimplemented';
        //const request = this.dto();
        //return this.doPut('url', request);
    }

    //@RequestMapping(value = "/Nonconformances/getAvailableNcTypes", method = RequestMethod.PUT)
    //public @ResponseBody List<NcTypeResponseDTO> getAvailableNcTypes(@RequestBody NcTypeRequestDTO request) {
    getAvailableNcTypes(request) {
        return this.doPut('Nonconformances/getAvailableNcTypes', request);
    }

    // Stop NonconformanceController

    //Start NonconformanceListController

    //@RequestMapping(value = "/getNonconformanceList", method = RequestMethod.PUT)
    //public NonconformanceListResponseDTO getNonconformanceList(@RequestBody NonconformanceListRequestDTO request) {
    nonconformanceListGet() {
        const userData = this.getUser().getUserData();
        const request = new NonconformanceListRequestDto();
        request.businessUnit = userData.businessUnit;
        request.masterBusinessUnit = userData.masterBusinessUnit;
        request.orderNum = userData.orderNum;
        request.operation = userData.operation;
        request.partNum = userData.partNum;
        request.serialsList = userData.serials;
        request.stepOrder = userData.stepOrder;
        request.subStepOrder = userData.subStepOrder;
        request.atRework = userData.atRework ? userData.atRework : 'N';
        // do more error checking
        return this.doPut('getNonconformanceList', request);
    }

    getNonconformanceList(params) {
        return this.doPut('getNonconformanceList', params);
    }

    //Stop NonconformanceListController

    // Start NonconformanceTaskController

    //@RequestMapping(value = "/loadNonconformanceTask", method = RequestMethod.PUT)
    //public NonconformanceTaskLoadResponseDTO loadNonconformanceTask(@RequestBody NonconformanceTaskLoadRequestDTO request){
    nonconformanceTaskLoad(nonconformanceTaskLoadRequestDto) {
        return this.doPut('loadNonconformanceTask', nonconformanceTaskLoadRequestDto);
    }

    //@RequestMapping(value = "/saveNonconformanceTask", method = RequestMethod.PUT)
    //public NonconformanceTaskSaveResponseDTO saveNonconformanceTask(@RequestBody NonconformanceTaskSaveRequestDTO request){
    nonconformanceTaskSave(nonconformanceTaskSaveRequestDto, cleanup) {
        if (cleanup) { //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut('nonconformanceTaskCleanup', nonconformanceTaskSaveRequestDto); //cleanup performs save, unlock and logout.
        } else {
            return this.doPut('saveNonconformanceTask', nonconformanceTaskSaveRequestDto);
        }
    }

    nonconformanceCheckTaskIsComplete(ncsn) {
        const params = {
            "businessUnit":       this.getUser().getUserData().businessUnit,
            "masterBusinessUnit": this.getUser().getUserData().masterBusinessUnit,
            "ncsn":               ncsn
        };
        return this.doPut('nonconformanceCheckTaskIsComplete', params);
    }

    // Stop NonconformanceTaskController

    // Stop nonconformance
    getAdhocAttachment(attachmentRequest) {
        return this.doPut('getAttachment', attachmentRequest, true);
    }
    saveTestInspect(params) {
        return this.doPut('testInspect/saveTestInspect', params, false);
    }

    // unused: see ipInspectionSave, ipDeleteCriteria
    // saveInspection ( saveRequest, hideLoadPanel, sync ) {
    //     if ( sync ) { //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
    //         return this.doSyncPut( 'IPInspection/cleanup', saveRequest, hideLoadPanel ); //Supress loading panel if just rowsaving. cleanup performs save, unlock and logout.
    //     } else {
    //         return this.doPut( 'IPInspection/save', saveRequest, hideLoadPanel ); //Supress loading panel if just rowsaving.
    //     }
    // }
    // deleteInspectionRow ( saveRequest ) {
    //     return this.doPut( 'IPInspection/delete', saveRequest );
    // }

    // duplicate? see ipInsertCommonCriteria
    setInsertCommonCriteria(qryParms) {
        return this.doPut('IPInspection/insertcommoncriteria', qryParms);
    }

    addIpCommonCriteria(params) {
        return this.doPut('ipInspection/addCommonCriteria', params);
    }

    applyChangesToTcConfiguration(saveRequest, sync) {
        if (sync) { //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut('traceableConfiguration/cleanup', saveRequest); //cleanup performs apply changes, unlock and logout.
        } else {
            return this.doPut('traceableConfiguration/configurationApplyChanges', saveRequest);
        }
    }

    updateSnUpperLevel(params) {
        return this.doPut('traceableConfiguration/updateSnUpperLevel', params);
    }

    updateTcLowerLevel(params) {
        return this.doPut('traceableConfiguration/updateLowerLevel', params);
    }

    inspectionUnlock(qryParms) {
        return this.doSyncPut('Inspection/Unlock', qryParms, true);
    }
    getWOStatus(viewAll) {
        const userData = this.getUser().getUserData();
        const operationCode = viewAll == true ? null : userData.operation;
        const stepOrder = viewAll == true ? null : userData.stepOrder;
        const subStepOrder = viewAll == true ? null : userData.subStepOrder;
        const request = {
            "businessUnit":       userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit,
            "orderNum":           userData.orderNum,
            "operation":          operationCode,
            "stepOrder":          stepOrder,
            "subStepOrder":       subStepOrder,
            "serials":            userData.serials,
            "partNum":            userData.partNum
        };
        return this.doPut('getWOStatus', request);
    }

    getSpecificWOStatus(workOrder, operationCode, stepOrder, subStepOrder, serials, partNum, isSerialized) {
        const userData = this.getUser().getUserData();
        const request = {
            "businessUnit":       userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit,
            "orderNum":           workOrder,
            "operation":          operationCode,
            "stepOrder":          stepOrder,
            "subStepOrder":       subStepOrder,
            "serials":            serials,
            "partNum":            partNum,
            "isSerialized":       isSerialized
        };
        return this.doPut('getWOStatus', request);
    }

    getGridLayout(user, gridName, configName) {
        let d = $.Deferred();
        let state = {};
        if (gridName) {
            const params = {
                "loginId":    user ? user.getLoginId() : null,
                "moduleId":   'WEB',
                "screenName": gridName,
                "configName": configName
            };

            this.doPut('getGridLayout', params, true).then(result => {
                var data = result.data;
                if (data && data.ldata) {
                    state = JSON.parse(data.ldata);
                }
                d.resolve(state);
            });
        } else {
            d.resolve(state);
        }
        return d.promise();
    }

    setGridLayout(user, gridName, configName, gridSetting) {
        if (gridName && user) {
            let gridSettingDeepCopy = angular.copy(gridSetting);
            if (gridSettingDeepCopy.selectedRowKeys) {
                delete gridSettingDeepCopy.selectedRowKeys;
            }
            if (gridSettingDeepCopy.filterValue) {
                delete gridSettingDeepCopy.filterValue;
            }
            if (gridSettingDeepCopy.columns) {
                for (var i = 0; i < gridSettingDeepCopy.columns.length; i++) {
                    if (gridSettingDeepCopy.columns[i].filterValues) {
                        delete gridSettingDeepCopy.columns[i].filterValues;
                    }
                    if (gridSettingDeepCopy.columns[i].sortIndex) {
                        delete gridSettingDeepCopy.columns[i].sortIndex;
                    }
                    if (gridSettingDeepCopy.columns[i].sortOrder) {
                        delete gridSettingDeepCopy.columns[i].sortOrder;
                    }
                }
            }
            var settings = JSON.stringify(gridSettingDeepCopy);

            const params = {
                "loginId":    user.getLoginId(),
                "moduleId":   'WEB',
                "screenName": gridName,
                "configName": configName,
                "ldata":      settings
            };

            this.gridLayoutConfigCache = {};

            return this.doPut('setGridLayout', params, true).then(result => result.data);
        } else {
            return new Promise((resolve, reject) => {
                resolve({});
            });
        }
    }

    // Splitter Settings Save Process Begins Here
    getSplitterSettings(user, splitterName, configName) {
        const params = {
            "loginId":    user.getLoginId(),
            "moduleId":   'WEB',
            "screenName": splitterName,
            "configName": configName
        };

        return this.doPut('getSplitterSettings', params, true).then(result => result.data);
    }

    setSplitterSettings(user, splitterName, splitterSerrings, configName) {
        var settings = JSON.stringify(splitterSerrings);
        const params = {
            "loginId":    user.getLoginId(),
            "moduleId":   'WEB',
            "screenName": splitterName,
            "configName": configName,
            "ldata":      settings
        };

        return this.doPut('setSplitterSettings', params, true).then(result => result.data);
    }
    // Splitter Settings Save Process End Here

    getGridLayoutConfigList(user, gridName, whereFrom) {
        let d = $.Deferred();
        const params = {
            "loginId":      user ? user.getLoginId() : null,
            "moduleId":     'WEB',
            "screenName":   gridName,
            "businessUnit": user ? user.getUserData().businessUnit : null,
            "whereFrom":    whereFrom
        };
        if (gridName) {
            let key = JSON.stringify(params);
            if (this.gridLayoutConfigCache[key]) {
                d.resolve(angular.copy(this.gridLayoutConfigCache[key]));
            } else {
                this.doPut('getGridConfigList', params, true).then(result => {
                    this.gridLayoutConfigCache[key] = result.data.gridConfigs;
                    d.resolve(angular.copy(result.data.gridConfigs));
                });
            }
        } else {
            d.resolve();
        }
        return d.promise();
    }

    deleteGridLayoutCofig(gUserSettingsPk) {
        const params = {
            "gUserSettingsPk": gUserSettingsPk
        };
        this.gridLayoutConfigCache = {};
        return this.doPut('deleteGridConfig', params, true);
    }

    updateGridLayoutCofig(user, gridName, gUserSettingsPk, configName, gridSetting, isPublic, securityGroups, whereFrom) {
        if (gridSetting.selectedRowKeys) {
            delete gridSetting.selectedRowKeys;
        }
        var settings = JSON.stringify(gridSetting);
        const params = {
            "loginId":         user.getLoginId(),
            "businessUnit":    user.getUserData().businessUnit,
            "screenName":      gridName,
            "gUserSettingsPk": gUserSettingsPk,
            "configName":      configName,
            "ldata":           settings,
            "isPublic":        isPublic,
            "securityGroups":  securityGroups,
            "whereFrom":       whereFrom
        };
        this.gridLayoutConfigCache = {};
        return this.doPut('updateGridLayout', params, true);
    }

    dashboardGet(params) {
        console.log("data for dashboardget svc called");
        const userData = this.getUser().getUserData();
        const request = new DashboardRequestDto();
        request.businessUnit = userData.businessUnit;
        request.partNumber = params.partNumber;
        request.workOrder = params.workOrder;
        request.workCenter = params.workCenter;
        request.currentOperation = params.currentOperation;
        request.lastOperation = params.lastOperation;
        request.dateReleased = params.dateRelease;
        request.factoryCode = params.factoryCode;
        request.warehouse = params.warehouse;
        request.serialNumber = params.serialNumber;
        request.workOrderStatus = params.workOrderStatus;
        request.maxRecordCount = userData.setupObj.maxRecordCount; //not in the query form how to get
        // them
        request.masterBusinessUnit = userData.masterBusinessUnit;
        request.projectAccess = params.projectAccess;
        request.activateProjAccs = params.activateProjAccs;
        request.sigNumOfPrjCh = params.sigNumOfPrjCh;
        request.inclNullProjects = params.inclNullProjects;
        request.loginId = params.loginId;
        console.log(request);

        // // do more error checking
        return this.doPut('sfs/worklistquery', request);
    }

    getDashboardSerials(params) {
        console.log("Calling getDashboardSerials");
        const userData = this.getUser().getUserData();
        const request = new WorkOrderSerialsRequestDTO();
        request.businessUnit = userData.businessUnit;
        request.workOrder = params.workOrder;
        request.partNum = params.partNum;
        request.masterBusinessUnit = params.masterBusinessUnit;
        //console.log( "getDashboardSerials request: " + request );
        // return this.doPut('workorder/getserials', request);
        return this.doPut('sfs/getWorkOrderSerialsAndStatus', request);
    }

    getDashboardPreferences(params) {
        return this.doPut('dashboard/getDashboardPreferences', params);
        // return this.doPut('sqm/getSQMDashboardPreferences', params);
    }

    // getDataForDashboardQuery(params) {
    //     return this.doPut('sqm/getDataForDashboardQuery', params);
    // }

    updateDashboardPrefs(params) {
        return this.doPut('sqm/updateSQMDashboardPreferences', params);
    }

    //TODO lgh 2/9/2016: This should really be in an attachment service. Need to break up the attachmentBar.js into a service and have the component call into that
    copyAttachments(attachmentCopyRequestDTO) {
        return this.doPut('copyAttachments', attachmentCopyRequestDTO);
    }

    lockRecord(qryParms) {
        return this.doPut('lockRecord', qryParms, true);
    }
    unLockRecord(qryParms, sync) {
        if (sync) { //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut('unLockRecord', qryParms);
        } else {
            return this.doPut('unLockRecord', qryParms);
        }
    }
    //JPC 3/7/16 ID#31955
    getStandardDispData(useNcFactoryRelationship, factoryCode) {
        const params = {
            "businessUnit":             this.getUser().getUserData().businessUnit,
            "masterBusinessUnit":       this.getUser().getUserData().masterBusinessUnit,
            "useNcFactoryRelationship": useNcFactoryRelationship,
            "factoryCode":              factoryCode
        };
        return this.doPut('getStandardDisp', params, true);
    }

    getStandardClosureData() {
        let params = {
            "businessUnit": this.getUser().getUserData().businessUnit,
        };
        return this.doPut('getStandardClosure', params, true);
    }

    //JPC 3/7/16 ID#31955
    getStandardDispMemo(qryParms) {
        return this.doPut('memo', qryParms, true);
    }

    getTestInspectCreateSetup(parms) {
        return this.doPut('testInspect/getSetup', parms);
    }

    //mwi 6/6/2016 #31965 - returns a list of open Nonconformances linked to the inspection
    getOpenNcData(orderNum, serialNumber, businessUnit) {
        const request = new NonconformanceListRequestDto();
        request.orderNum = orderNum;
        request.serialNumber = serialNumber;
        request.businessUnit = businessUnit;
        request.masterBusinessUnit = this.getUser().getUserData().masterBusinessUnit;

        return this.doPut('getOpenNcData', request, true);
    }

    //mwi 6/6/2016 #31965
    reverseNonconformance(ncNumber, businessUnit, loginId) {
        const params = {
            "ncnumber":     ncNumber,
            "businessUnit": businessUnit,
            "loginId":      loginId
        };
        return this.doPut('reverseNonconformance', params, true);
    }

    //mwi 6/6/2016 #31965
    appendToNonconformance(ncNumber, businessUnit, loginId, ipsn, defects, traceableElements, operationCode, stepOrder, stepOrderSub) {
        const params = {
            "ncnumber":          ncNumber,
            "businessUnit":      businessUnit,
            "loginId":           loginId,
            "modLinkSn":         ipsn,
            "defects":           defects,
            "traceableElements": traceableElements,
            "operationCode":     operationCode,
            "stepOrder":         stepOrder,
            "stepOrderSub":      stepOrderSub,
            "isFromSFE":         true
        };
        return this.doPut('appendToNonconformance', params, true);
    }
    validateToolNumber(toolNum, gageValidate) {
        const params = {
            "toolNum":            toolNum,
            "gageValidate":       gageValidate,
            "businessUnit":       this.getUser().getUserData().businessUnit,
            "masterBusinessUnit": this.getUser().getUserData().masterBusinessUnit
        };
        return this.doPut('tools/validateToolNumberEntered', params, false);
    }
    validateTestInspect(params) {
        return this.doPut('testInspectValidate/validateTestInspect', params, false);
    }

    ipSaveTool(params) {
        return this.doPut('IPInspection/saveTool', params, true);
    }

    ipDeleteTool(params) {
        return this.doPut('IPInspection/deleteTool', params, true);
    }
    getIPInspectListForPartNumber(partNumber) {
        const params = {
            "partNumber": partNumber
        };
        return this.doPut('ip/getIPInspectListForPartNumber', params, true);
    }

    getSpecificCriteriaList(params) {
        return this.doPut('ipMaintenance/getIpSpecificCrit', params);
    }

    saveIpCriteriaRecord(params) {
        return this.doPut('ipMaintenance/saveIpCriteria', params);
    }

    saveRiCriteriaRecord(params) {
        return this.doPut('ri/saveDeleteRiSpecificCriteria', params);
    }

    saveIpCommonCriteria(params) {
        return this.doPut('ipMaintenance/saveIpCommonCriteria', params);
    }

    getDescriptionListsData(params) {
        return this.doPut('ipMaintenance/getSpecCritDetailDropDownInfo', params);
    }

    createMultipleIpCriteriaFromCopyWiz(params) {
        return this.doPut('ipMaintenance/createMultipleIpCriteriaFromCopyWiz', params);
    }

    validateIpSpecCritList(params) {
        return this.doPut('ipMaintenance/validateIpSpecCritList', params);
    }

    validateRiSpecCritList(params) {
        return this.doPut('ri/validateRiSpecCritList', params);
    }

    createMultipleRiCriteriaFromCopyWiz(params) {
        return this.doPut('ri/createMultipleRiCriteriaFromCopyWiz', params);
    }

    getIpCriteriaHistory(params) {
        return this.doPut('ipMaintenance/getIpCriteriaHistory', params);
    }

    getIpCommonCriteriaHistory(params) {
        return this.doPut('ipMaintenance/getIpCommonCriteriaHistory', params);
    }

    deleteIpCriteria(params) {
        return this.doPut('ipMaintenance/deleteIpCriteria', params);
    }

    deleteIpCommonCriteria(params) {
        return this.doPut('ipMaintenance/deleteIpCommonCriteria', params);
    }

    getIpCriteriaUsageList(params) {
        return this.doPut('ipMaintenance/getIpCriteriaUsageList', params);
    }

    getRiCriteriaUsageList(params) {
        return this.doPut('ri/getRiSpecUsage', params);
    }

    getRiSpecificCriteriaHistory(params) {
        return this.doPut('ri/getRiSpecificCriteriaHistory', params);
    }

    massReassignRi(params) {
        return this.doPut('ri/massReassign', params);
    }

    getNCListForPartNumber(partNumber, isShowLimitedRecord, ncStatus) {
        const params = {
            "partNum":            partNumber,
            "businessUnit":       this.getUser().getUserData().businessUnit,
            "masterBusinessUnit": this.getUser().getUserData().masterBusinessUnit,
            "showLimitedRecord":  isShowLimitedRecord,
            "ncStatus":           ncStatus
        };
        return this.doPut('getNonconformanceList', params, true);
    }
    sfeSaveTool(params) {
        return this.doPut('sf/saveTool', params, true);
    }
    sfeDeleteTool(params) {
        return this.doPut('sf/deleteTool', params, true);
    }
    getSerialReworkOrScrap(params) {
        return this.doPut('testInspect/serialRework', params, false);
    }
    getSerialScrapOrDestroyed(params) {
        return this.doPut('testInspect/serialDestroyedScrap', params);
    }
    getSerialRework(params) {
        return this.doPut('testInspect/serialRework', params, false);
    }
    getSerialScrap(params) {
        return this.getSerialRework(params);
    }
    getComponentRefDesFromBOM(params) {
        return this.doPut('testInspect/getComponentRefDesFromBOM', params, false);
    }
    getComponentPartFromBOM(params) {
        return this.doPut('testInspect/getComponentPartFromBOM', params, false);
    }
    getOpenNcSnList(params) {
        return this.doPut('testInspect/getOpenNcSnList', params);
    }
    getNotCompleteSnOperations(params) {
        return this.doPut('sf/getNoncompleteSnOperations', params);
    }

    getUserFromServer() {
        return this.doPut('sqm/getUser', {});
    }

    getUserFromServerWhenChangeBusinessUnit(params) {
        return this.doPut('sqm/getUser', params);
    }

    getSnParameter(params) {
        return this.doPut('partReplacement/getSNParameter', params);
    }

    getPnBySn(params) {
        return this.doPut('partReplacement/getPartNumberBySn', params);
    }

    getllPnByllSn(params) {
        return this.doPut('partReplacement/getllPartNumberByllSn', params);
    }

    getRecordToChangePart(params) {
        return this.doPut('partReplacement/getRrecordToChangePart', params);
    }

    updateRecordToChangePart(params) {
        return this.doPut('partReplacement/updateRrecordToChangePart', params);
    }

    // AdminUI server calls

    loadUILayout(params) {
        return this.doPut('uiLayout/loadLayout', params);
    }

    saveUILayout(params) {
        return this.doPut('uiLayout/saveLayout', params);
    }

    saveUserPref(params) {
        return this.doPut('web/setUserPreferences', params);
    }

    getUserPref(params) {
        return this.doPut('web/getUserPreferences', params);
    }

    saveGUserSettings(params) {
        return this.doPut('web/setGUserSettings', params);
    }

    getGUserSettings(params) {
        return this.doPut('web/getGUserSettings', params);
    }

    getAuditTrail(params) {
        return this.doPut('getAuditTrail', params);
    }

    // Audit Management server calls
    // TODO Remove this call
    // getAuditList(params) {
    //     return this.doPut('audit/getAuditList', params);
    // }

    queryAuditList(params) {
        return this.doPut('audit/queryAuditList', params);
    }

    getAuditTypeViewList(params) {
        return this.doPut('audit/getViewableAuditTypeList', params);
    }

    getAuditTypeList(params) {
        return this.doPut('audit/getAvailableAuditTypes', params);
    }

    getAuditIdentificationData(params) {
        return this.doPut('audit/getAuditIdentification', params);
    }

    createOrUpdateAudit(params) {
        return this.doPut('audit/createOrUpdateAuditRecord', params);
    }

    getAuditCriteria(params) {
        return this.doPut('audit/getAuditResult', params);
    }

    updateBlankResult(params) {
        return this.doPut('audit/updateBlankResult', params);
    }

    deleteBlankResult(params) {
        return this.doPut('audit/deleteBlankResult', params);
    }

    addAuditResult(params) {
        return this.doPut('audit/addAuditResult', params);
    }

    getAmMemoText(params) {
        return this.doPut('audit/memotext', params);
    }

    saveAuditCriteriaRow(params, hideLoadPanel) {
        return this.doPut('audit/updateCriteria', params, hideLoadPanel);
    }

    getAmCommonCriteria() {
        return this.doPut('audit/getAMCommonCriteria');
    }

    saveAuditRecord(params, cleanup) {
        if (cleanup) {
            return this.doSyncPut('audit/cleanup', params);
        } else {
            return this.doPut('audit/save', params);
        }
    }

    reassignAudit(params) {
        return this.doPut('audit/reassign', params);
    }

    lockAudit(params) {
        return this.doPut('audit/lock', params, true);
    }

    unlockAudit(params, cleanup) {
        if (cleanup) {
            return this.doSyncPut('audit/unlockLogout', params);
        } else {
            return this.doPut('audit/unlock', params);
        }
    }

    setAuditApproval(params) {
        return this.doPut('audit/setApproval', params);
    }

    getCaTypesListForCaGeneration(params) {
        return this.doPut('ca/getCATypesToGenerateCAFromAM', params);
    }

    getCaTypesListForSpc(params) {
        return this.doPut('ca/getCATypesToGenerateCAFromSPC', params);
    }

    deleteAudit(params) {
        return this.doPut('audit/deleteScheduledAudit', params);
    }

    reactivateAudit(params) {
        return this.doPut('audit/reactivateScheduledAudit', params);
    }

    reverseAudit(params) {
        return this.doPut('audit/reverseAudit', params);
    }

    // Audit Scheduling Server Calls
    auditSchedulingQuery(params) {
        return this.doPut('audit/amSchedulingGetList', params);
    }

    getAuditSchedulingTypeSelect(params) {
        return this.doPut('audit/amSchedulingTypeSelect', params);
    }

    saveProcessCodeList(params) {
        return this.doPut('audit/saveAmAuditToProcessCode', params);
    }

    deleteProcessCodeList(params) {
        return this.doPut('audit/deleteAmAuditToProcessCode', params);
    }

    findPartGroupList(params) {
        return this.doPut('find/partGroup', params);
    }

    savePartGroupList(params) {
        return this.doPut('audit/saveAmAuditToPartGroup', params);
    }

    deletePartGroupList(params) {
        return this.doPut('audit/deleteAmAuditToPartGroup', params);
    }

    findMemoTextListAM(params) {
        return this.doPut('audit/amObjectiveComments', params);
    }

    saveAmObjectiveComment(params) {
        return this.doPut('audit/saveAmObjectiveComment', params);
    }

    getAmPassFailCodes(params) {
        return this.doPut('audit/amPassFailCodes', params);
    }

    saveAmPassFailCode(params) {
        return this.doPut('audit/saveAmPassFailCode', params);
    }

    getAmEscalationList(params) {
        return this.doPut('audit/getEscalationList', params);
    }

    updateAmEscalation(params) {
        return this.doPut('audit/updateEscalation', params);
    }

    getLocationCodeList(params) {
        return this.doPut('find/getLocationCodesBasedOnModule', params);
    }

    getFactoryCodeList(params) {
        return this.doPut('find/getFactoryCodesBasedOnModule', params);
    }

    getFracasIdentifierList(params) {
        return this.doPut('find/getActiveorDeactiveFracasIdentifierList', params);
    }

    getgFracasIdentifierList(params) {
        return this.doPut('fracas/getFracasIdentifierList', params);
    }

    saveFracasIdentifier(params) {
        return this.doPut('fracas/saveFracasIdentifier', params);
    }

    getCustomerTypeList(params) {
        return this.doPut('find/getActiveDeactiveCustomerType', params);
    }

    findManufacturerList(params) {
        return this.doPut('find/manufacturer', params);
    }

    getManufacturingPlanList (params) {
        return this.doPut('gd/getManufacturingPlanList', params);
    }

    saveUpdateManufacturingPlan(params) {
        return this.doPut('gd/saveUpdateManufacturingPlan', params);
    }

    getGPlanningTypeList(params) {
        return this.doPut('gd/getGPlanningTypeList', params);
    }

    // setAmData(result){
    //     this.AmData = result;
    // }

    // getAmData(){
    //     return this.AmData;
    // }

    // Audit Maintenance/Administration Server Calls

    getCommodityList(params) {
        return this.doPut('audit/getCommodityList', params);
    }

    getCommodityToCommonCriteriaList(params) {
        return this.doPut('audit/getAmCommtoCommonCritRelList', params);
    }

    findCommonCritForAudit(params) {
        return this.doPut('audit/getAmCommonCriteriaList', params);
    }

    saveCommodityToCommonCritData(params) {
        return this.doPut('audit/amCommToCommonCritSaveOrUpdate', params);
    }

    getProcessListForProcessToCommonRel(params) {
        return this.doPut('audit/getProcessCodeListForProcessCodesToCommonCritRel', params);
    }

    getAmProcessToCommonCriteriaList(params) {
        return this.doPut('audit/getAmProcessToCommonCritRelList', params);
    }

    saveProcessToCommonCritData(params) {
        return this.doPut('audit/amProcessToCommonCritSaveOrUpdate', params);
    }

    getAuditTypeToCommonCriteriaList(params) {
        return this.doPut('audit/getAuditTypeToCommonCriteriaRelList', params);
    }

    saveAuditTypeToCommonCritData(params) {
        return this.doPut('audit/amAuditTypeToCommonCritSaveOrUpdate', params);
    }

    getPartGroupListForPartGroupToCommonRel(params) {
        return this.doPut('audit/getPartGroupListForPartGroupToCommonCritRel', params);
    }

    saveAmAuditToCommodity(params) {
        return this.doPut('audit/saveAmAuditToCommodity', params);
    }

    deleteAmAuditToCommodity(params) {
        return this.doPut('audit/deleteAmAuditToCommodity', params);
    }

    saveAmAuditToPartNumber(params) {
        return this.doPut('audit/saveAmAuditToPartNumber', params);
    }

    deleteAmAuditToPartNumber(params) {
        return this.doPut('audit/deleteAmAuditToPartNumber', params);
    }

    auditInitiate(params) {
        return this.doPut('audit/auditInitiate', params);
    }

    //Code Maintenance server calls
    getCapabilities(params) {
        return this.doPut('configuration/capability/list', params);
    }

    createCapability(params) {
        return this.doPut('configuration/capability/create', params);
    }

    getCapabilityCodeList(params) {
        return this.doPut('cm/getCapabilityCodeList', params);
    }

    updateCapability(params) {
        return this.doPut('configuration/capability/update', params);
    }

    deleteCapability(params) {
        return this.doPut('configuration/capability/delete', params);
    }

    reactivateCapability(params) {
        return this.doPut('configuration/capability/reactivate', params);
    }

    getSupplierType(params) {
        return this.doPut('configuration/supplierType/list', params);
    }

    getSupplierTypeList(params) {
        return this.doPut('configuration/supplierType/list', params);
    }

    createSupplierType(params) {
        return this.doPut('configuration/supplierType/create', params);
    }

    updateSupplierType(params) {
        return this.doPut('configuration/supplierType/update', params);
    }

    reactivateSupplierType(params) {
        return this.doPut('configuration/supplierType/reactivate', params);
    }

    deleteSupplierType(params) {
        return this.doPut('configuration/supplierType/delete', params);
    }

    getSurveyApprovalClass(params) {
        return this.doPut('configuration/surveyApproval/list', params);
    }

    createSurveyApprovalClass(params) {
        return this.doPut('configuration/surveyApproval/create', params);
    }

    updateSurveyApprovalClass(params) {
        return this.doPut('configuration/surveyApproval/update', params);
    }

    reactivateSurveyApprovalClass(params) {
        return this.doPut('configuration/surveyApproval/reactivate', params);
    }

    deleteSurveyApprovalClass(params) {
        return this.doPut('configuration/surveyApproval/delete', params);
    }

    getQICCodesList(params) {
        return this.doPut('configuration/qicCodes/list', params);
    }

    createQICCode(params) {
        return this.doPut('configuration/qicCodes/create', params);
    }

    updateQICCode(params) {
        return this.doPut('configuration/qicCodes/update', params);
    }

    reactivateQICCode(params) {
        return this.doPut('configuration/qicCodes/reactivate', params);
    }

    deleteQICCodes(params) {
        return this.doPut('configuration/qicCodes/delete', params);
    }

    getSupplierStatusList(params) {
        return this.doPut('configuration/supplierStatus/list', params);
    }

    createSupplierStatus(params) {
        return this.doPut('configuration/supplierStatus/create', params);
    }

    updateSupplierStatus(params) {
        return this.doPut('configuration/supplierStatus/update', params);
    }

    reactivateSupplierStatus(params) {
        return this.doPut('configuration/supplierStatus/reactivate', params);
    }

    deleteSupplierStatus(params) {
        return this.doPut('configuration/supplierStatus/delete', params);
    }

    getSrCategoryData(params) {
        return this.doPut('configuration/suppliercategory/get', params);
    }

    previewSrQICRanks(params) {
        return this.doPut('sm/previewSrQICRanks', params);
    }

    getSrSetup(params) {
        return this.doPut('configuration/suppliercategory/byName', params);
    }

    checkForDupplicateCategory(params) {
        return this.doPut('configuration/suppliercategory/getduplicatecategory', params);
    }

    getSupplierList(params) {
        return this.doPut('configuration/suppliercategory/list', params);
    }

    saveSrCategory(params) {
        return this.doPut('configuration/suppliercategory/update', params);
    }

    deleteSrCategory(params) {
        return this.doPut('configuration/suppliercategory/delete', params);
    }

    getSupplierHistoryComments(params) {
        return this.doPut('memo', params);
    }

    findCorrectiveAction(params) {
        return this.doPut('find/correctiveAction', params);
    }

    verifyCorrectiveAction(params) {
        return this.doPut('ca/verify', params);
    }

    insertCaLinkedDocument(params) {
        return this.doPut('ca/insertLinkedDocument', params);
    }

    findPartCriticality(params, hideLoadPanel) {
        return this.doPut('find/partCriticality', params, hideLoadPanel);
    }

    listPartCriticalities(params) {
        return this.doPut('cm/listPartCriticalities', params);
    }

    saveOrUpdatePartCriticality(params) {
        return this.doPut('cm/updateSavePartCriticality', params);
    }

    saveOrUpdatePlanningType(params) {
        return this.doPut('gd/saveOrUpdateGPlanningType', params);
    }

    listPlanningTypes(params) {
        return this.doPut('gd/getGPlanningTypeList', params);
    }

    //Corrective Action
    // TODO Remove
    // getCAList(params) {
    //     return this.doPut('ca/list', params);
    // }

    queryCAList(params) {
        return this.doPut('ca/queryCAList', params);
    }

    getCAApprovals(params) {
        return this.doPut('ca/ApprovalsList', params);
    }

    getCorrectHistList(params) {
        return this.doPut('ca/getCorrectHistList', params);
    }

    getCaRecord(params, hideLoadPanel) {
        return this.doPut('ca/get', params, hideLoadPanel);
    }

    getCorrectRecord(params, hideLoadPanel) {
        return this.doPut('getCaRecord', params, hideLoadPanel);
    }

    saveCaIdentification(params) {
        return this.doPut('ca/createOrUpdate', params);
    }

    createLinkedCA(params) {
        return this.doPut('ca/createLinkedCA', params);
    }

    isTaskPlansCompleted(params) {
        return this.doPut('ca/isTaskPlansCompleted', params);
    }

    //Corrective Action -> Ca Type
    //As getCaTypeList is declared so Current is added to this method
    getCaTypeCurrentList(params) {
        return this.doPut('ca/getCaTypeList', params);
    }

    getCaTypeHistList(params) {
        return this.doPut('ca/getCaTypeHistList', params);
    }

    deleteCaTypeRecord(params) {
        return this.doPut('ca/deleteCaTypeRecord', params);
    }

    updateSaveCaTypeRecord(params) {
        return this.doPut('ca/updateSaveCaTypeRecord', params);
    }

    createOrUpdateRskApproval(params) {
        return this.doPut('rsk/createOrUpdateRskApproval', params);
    }

    getCaProcessCodeListForCodeUsage(params) {
        return this.doPut('ca/getCaProcessCodeList', params);
    }

    getCaTypeApprGroupRelList(params) {
        return this.doPut('ca/getCaTypeApprGroupRelList', params);
    }

    getRskTypeApprGroupRelList(params) {
        return this.doPut('rsk/getRskTypeApprGroupRelList', params);
    }

    getRskTypeCaTypeRelList(params) {
        return this.doPut('rsk/getRskTypeCaTypeRelList', params);
    }

    updateSaveCaApprGroupRelRecord(params) {
        return this.doPut('ca/updateSaveCaApprGroupRelRecord', params);
    }

    updateSaveRskApprGroupRelRecord(params) {
        return this.doPut('rsk/updateSaveRskApprGroupRelRecord', params);
    }

    deleteCaTypeApprGroupRelRecord(params) {
        return this.doPut('ca/deleteCaTypeApprGroupRelRecord', params);
    }

    getCaTypeCauseCdRelList(params) {
        return this.doPut('ca/getCaTypeCauseCdRelList', params);
    }

    updateSaveCaTypeCauseCdRelRecord(params) {
        return this.doPut('ca/updateSaveCaTypeCauseCdRelRecord', params);
    }

    deleteCaTypeCauseCdRelRecord(params) {
        return this.doPut('ca/deleteCaTypeCauseCdRelRecord', params);
    }

    getCaTypeCorrectCdRelList(params) {
        return this.doPut('ca/getCaTypeCorrectCdRelList', params);
    }

    updateSaveCaTypeCorrectCdRelRecord(params) {
        return this.doPut('ca/updateSaveCaTypeCorrectCdRelRecord', params);
    }

    deleteCaTypeCorrectCdRelRecord(params) {
        return this.doPut('ca/deleteCaTypeCorrectCdRelRecord', params);
    }

    getCaTypeDefectLocRelList(params) {
        return this.doPut('ca/getCaTypeDefectLocRelList', params);
    }

    updateSaveCaTypeDefectLocRelRecord(params) {
        return this.doPut('ca/updateSaveCaTypeDefectLocRelRecord', params);
    }

    deleteCaTypeDefectLocRelRecord(params) {
        return this.doPut('ca/deleteCaTypeDefectLocRelRecord', params);
    }

    getCaTypeFactoryCdRelList(params) {
        return this.doPut('ca/getCaTypeFactoryCdRelList', params);
    }

    updateSaveCaTypeFactoryCdRelRecord(params) {
        return this.doPut('ca/updateSaveCaTypeFactoryCdRelRecord', params);
    }

    deleteCaTypeFactoryCdRelRecord(params) {
        return this.doPut('ca/deleteCaTypeFactoryCdRelRecord', params);
    }

    getCaTypeProcessCdRelList(params) {
        return this.doPut('ca/getCaTypeProcessCdRelList', params);
    }

    updateSaveCaTypeProcessCdRelRecord(params) {
        return this.doPut('ca/updateSaveCaTypeProcessCdRelRecord', params);
    }

    deleteCaTypeProcessCdRelRecord(params) {
        return this.doPut('ca/deleteCaTypeProcessCdRelRecord', params);
    }

    getRskTypeProcessCdRelList(params) {
        return this.doPut('rsk/getRskTypeProcessCdRelList', params);
    }

    updateSaveRskTypeProcessCdRelRecord(params) {
        return this.doPut('rsk/updateSaveRskTypeProcessCdRelRecord', params);
    }

    deleteRskTypeProcessCdRelRecord(params) {
        return this.doPut('rsk/deleteRskTypeProcessCdRelRecord', params);
    }

    getCaTypeStdLnRelList(params) {
        return this.doPut('ca/getCaTypeStdLnRelList', params);
    }

    updateSaveCaTypeStdLnRelRecord(params) {
        return this.doPut('ca/updateSaveCaTypeStdLnRelRecord', params);
    }

    deleteCaTypeStdLnRelRecord(params) {
        return this.doPut('ca/deleteCaTypeStdLnRelRecord', params);
    }

    getCaTypeTaskPlanTempRelList(params) {
        return this.doPut('ca/getCaTypeTaskPlanTempRelList', params);
    }

    updateSaveCaTypeTaskPlanTempRelRecord(params) {
        return this.doPut('ca/updateSaveCaTypeTaskPlanTempRelRecord', params);
    }

    deleteCaTypeTaskPlanTempRelRecord(params) {
        return this.doPut('ca/deleteCaTypeTaskPlanTempRelRecord', params);
    }

    getCaTypeCategoryCdRelList(params) {
        return this.doPut('ca/getCaTypeCategoryCdRelList', params);
    }

    updateSaveCaTypeCategoryCdRelRecord(params) {
        return this.doPut('ca/updateSaveCaTypeCategoryCdRelRecord', params);
    }

    deleteCaTypeCategoryCdRelRecord(params) {
        return this.doPut('ca/deleteCaTypeCategoryCdRelRecord', params);
    }

    getCaCategoryList(params) {
        return this.doPut('ca/getCaCategoryList', params);
    }

    //CA Letter
    getCaLetterList(params) {
        return this.doPut('ca/getCaLetterList', params);
    }

    updateSaveCaLetterRecord(params) {
        return this.doPut('ca/updateSaveCaLetterRecord', params);
    }

    //CA Process Report Type
    getCaProcessReportList(params) {
        return this.doPut('ca/getCaProcessReportList', params);
    }

    deleteCaProcessReportRecord(params) {
        return this.doPut('ca/deleteCaProcessReportRecord', params);
    }

    updateSaveCaProcessReportRecord(params) {
        return this.doPut('ca/updateSaveCaProcessReportRecord', params);
    }

    validatePO(params) {
        return this.doPut('ca/validateAndGetPart', params);
    }

    getCaTypeList(params) {
        return this.doPut('ca/getCaTypes', params);
    }

    saveCaDiscrepancy(params) {
        return this.doPut('ca/saveDiscrepancy', params);
    }

    saveCauseCorrectiveAction(params) {
        return this.doPut('ca/saveCauseCorrectiveAction', params);
    }

    saveCaClosure(params) {
        return this.doPut('ca/saveClosure', params);
    }

    getCaClsLetter(params) {
        return this.doPut('ca/getClsLetter', params);
    }

    // validatePO(params){
    //     return this.doPut('ca/validateAndGetPart', params);
    // }

    processCa(params) {
        return this.doPut('ca/processCa', params);
    }

    createOrUpdateCaApproval(params) {
        return this.doPut('ca/createOrUpdateApproval', params);
    }

    createOrUpdateNcApproval(params) {
        return this.doPut('nc/createOrUpdateApproval', params);
    }

    getNcSubscriptionList(params) {
        return this.doPut('subscription/getNcSubscriptionList', params);
    }

    updateNcSubscriptionRelation(params) {
        return this.doPut('subscription/updateNcSubscriptionRelation', params);
    }

    workOrderPlanApprovalUpdate(params) {
        return this.doPut('workOrderPlanApprovalUpdate', params);
    }

    saveNcSubscriptionRelation(params) {
        return this.doPut('subscription/saveNcSubscriptionRelation', params);
    }

    deleteNcSubscriptionRelation(params) {
        return this.doPut('subscription/deleteNcSubscriptionRelation', params);
    }

    getCaSubscriptionList(params) {
        return this.doPut('subscription/getCaSubscriptionList', params);
    }

    updateCaSubscriptionRelation(params) {
        return this.doPut('subscription/updateCaSubscriptionRelation', params);
    }

    saveCaSubscriptionRelation(params) {
        return this.doPut('subscription/saveCaSubscriptionRelation', params);
    }

    deleteCaSubscriptionRelation(params) {
        return this.doPut('subscription/deleteCaSubscriptionRelation', params);
    }

    getCaLinkedDocumentList(params) {
        return this.doPut('linkedDocument/getCaLinkedDocumentList', params);
    }

    updateSaveCaLinkedDocument(params) {
        return this.doPut('linkedDocument/updateSaveCaLinkedDocument', params);
    }

    validateCaLinkedDocument(params) {
        return this.doPut('linkedDocument/validateCaLinkedDocument', params);
    }

    deleteCaLinkedDocument(params) {
        return this.doPut('linkedDocument/deleteCaLinkedDocument', params);
    }

    getNcKeyData(params) {
        return this.doPut('nc/getKeyData', params);
    }

    updateNcKeyData(params) {
        return this.doPut('nc/updateKeyData', params);
    }

    validateApprovedGrp(params) {
        return this.doPut('ca/validateApprovedGrp', params);
    }

    getStandardText(params) {
        return this.doPut('ca/standardText', params);
    }

    getNextDateInRange(params) {
        return this.doPut('getNextDateInRange', params);
    }

    getAcWorkDays(params) {
        return this.doPut('workday/getWorkDays', params);
    }

    deleteWorkDay(params) {
        return this.doPut('workday/deleteWorkDay', params);
    }

    saveWorkDay(params) {
        return this.doPut('workday/saveWorkDay', params);
    }

    newWorkDays(params) {
        return this.doPut('workday/newWorkDays', params);
    }

    getCaTaskPlans(params) {
        return this.doPut('ca/getCaTaskPlan', params);
    }

    getCaTaskPlanTemplate(params) {
        return this.doPut('ca/getCaTaskPlanTemplate', params);
    }

    getCaTaskPlanTemplateList(params) {
        return this.doPut('ca/getCaTaskPlanTemplateList', params);
    }

    saveAndCleanupCa(params, cleanup) {
        if (cleanup) {
            return this.doSyncPut('ca/cleanup', params);
        }
    }

    unlockCa(params, cleanup, hideLoadPanel) {
        if (cleanup) {
            return this.doSyncPut('ca/unlock', params, hideLoadPanel);
        } else {
            return this.doPut('ca/unlock', params, hideLoadPanel);
        }
    }

    lockCa(params) {
        return this.doPut('ca/lock', params, true);
    }

    saveTaskPlans(params, hideLoadPanel, sync) {
        if (sync) {
            return this.doSyncPut('ca/saveTaskPlans', params, hideLoadPanel);
        } else {
            return this.doPut('ca/saveTaskPlans', params, hideLoadPanel);
        }
    }

    reassignCa(params) {
        return this.doPut('ca/reassigCorrectiveAction', params);
    }

    updateCAApprovalComment(params) {
        return this.doPut('ca/saveUpdateApprovalComments', params);
    }

    sortCaApprovals(params) {
        return this.doPut('ca/sortApprovals', params);
    }

    getCaFactoryCodes(params) {
        return this.doPut('ca/factoryCodeList', params);
    }

    //Nonconformance
    // TODO Remove
    // query/getQuerySetup
    // nc/queryNcList
    // nc/get

    queryChList(params) {
        return this.doPut('ch/queryChList', params);
    }

    getChList(params) {
        return this.doPut('ch/list', params);
    }

    getChRecord(params) {
        return this.doPut('ch/get', params);
    }

    getChTypeReportLists(params) {
        return this.doPut('ch/getTypeReportLists', params);
    }

    getChActionHistoryList(params) {
        return this.doPut('ch/actionHistory', params);
    }

    saveChIdentification(params) {
        return this.doPut('ch/createOrUpdate', params);
    }

    saveChProductComplaint(params) {
        return this.doPut('ch/saveProductComplaint', params);
    }

    getChSerialMaster(params) {
        return this.doPut('ch/getChSerialMasterList', params);
    }

    updateChSerialEvaluation(params) {
        return this.doPut('ch/updateChSerialEvaluation', params);
    }

    unlockCh(params, cleanup) {
        if (cleanup) {
            return this.doSyncPut('ch/Unlock', params);
        } else {
            return this.doPut('ch/Unlock', params);
        }
    }

    complaintHandlingLock(nonconformanceGetRequestDto) {
        return this.doPut('ch/Lock', nonconformanceGetRequestDto, true);
    }

    getCHApprovals(params) {
        return this.doPut('ch/ApprovalsList', params);
    }

    updateCHApprovalComment(params) {
        return this.doPut('ch/saveUpdateApprovalComments', params);
    }

    sortChApprovals(params) {
        return this.doPut('ch/sortApprovals', params);
    }

    createOrUpdateChApproval(params) {
        return this.doPut('ch/createOrUpdateApproval', params);
    }

    reassignCh(params) {
        return this.doPut('ch/reassigComplaint', params);
    }

    //CH Subscription
    getChSubscriptionList(params) {
        return this.doPut('subscription/getChSubscriptionList', params);
    }

    updateChSubscriptionRelation(params) {
        return this.doPut('subscription/updateChSubscriptionRelation', params);
    }

    saveChSubscriptionRelation(params) {
        return this.doPut('subscription/saveChSubscriptionRelation', params);
    }

    deleteChSubscriptionRelation(params) {
        return this.doPut('subscription/deleteChSubscriptionRelation', params);
    }

    reverseCh(params) {
        return this.doPut('ch/reverse', params);
    }

    //CH Escalation
    getChEscalationList(params) {
        return this.doPut('ch/getChEscalationList', params);
    }

    chEscalationUpdate(params) {
        return this.doPut('ch/chEscalationUpdate', params);
    }

    //CH Type
    getChTypes(params) {
        return this.doPut('ch/getChTypeList', params);
    }

    getChTypeList(params) {
        return this.doPut('ch/getChTypes', params);
    }

    getAllChTypeList(params) {
        return this.doPut('ch/getAllChTypeList', params);
    }

    getChTypeHistory(params) {
        return this.doPut('ch/getChTypeHistory', params);
    }

    saveUpdateChType(params) {
        return this.doPut('ch/saveUpdateChType', params);
    }

    deleteChType(params) {
        return this.doPut('ch/deleteChType', params);
    }

    getChTypeToCaTypeList(params) {
        return this.doPut('ch/getChTypeToCaTypeList', params);
    }

    saveUpdateChTypeToCaType(params) {
        return this.doPut('ch/saveUpdateChTypeToCaType', params);
    }

    deleteChTypeToCaType(params) {
        return this.doPut('ch/deleteChTypeToCaType', params);
    }

    getChTypeToCauseCodeList(params) {
        return this.doPut('ch/getChTypeToCauseCodeList', params);
    }

    saveUpdateChTypeToCauseCode(params) {
        return this.doPut('ch/saveUpdateChTypeToCauseCode', params);
    }

    deleteChTypeToCauseCode(params) {
        return this.doPut('ch/deleteChTypeToCauseCode', params);
    }

    getChTypeToSourceList(params) {
        return this.doPut('ch/getChTypeToSourceList', params);
    }

    saveUpdateChTypeToSource(params) {
        return this.doPut('ch/saveUpdateChTypeToSource', params);
    }

    deleteChTypeToSource(params) {
        return this.doPut('ch/deleteChTypeToSource', params);
    }

    getChTypeToComplaintCodeList(params) {
        return this.doPut('ch/getChTypeToComplaintList', params);
    }

    saveUpdateChTypeToComplaintCode(params) {
        return this.doPut('ch/saveUpdateChTypeToComplaint', params);
    }

    deleteChTypeToComplaintCode(params) {
        return this.doPut('ch/deleteChTypeToComplaint', params);
    }

    getChTypeToProcessReportTypeList(params) {
        return this.doPut('ch/getChTypeToProcessReportTypeList', params);
    }

    saveUpdateChTypeToProcessReportType(params) {
        return this.doPut('ch/saveUpdateChTypeToProcessReportType', params);
    }

    deleteChTypeToProcessReportType(params) {
        return this.doPut('ch/deleteChTypeToProcessReportType', params);
    }

    getChTypeToProductGroupList(params) {
        return this.doPut('ch/getChTypeToProductGroupList', params);
    }

    saveUpdateChTypeToProductGroup(params) {
        return this.doPut('ch/saveUpdateChTypeToProductGroup', params);
    }

    deleteChTypeToProductGroup(params) {
        return this.doPut('ch/deleteChTypeToProductGroup', params);
    }

    getChTypeToProductSubGroupList(params) {
        return this.doPut('ch/getChTypeToProductSubgroupList', params);
    }

    saveUpdateChTypeToProductSubGroup(params) {
        return this.doPut('ch/saveUpdateChTypeToProductSubgroup', params);
    }

    deleteChTypeToProductSubGroup(params) {
        return this.doPut('ch/deleteChTypeToProductSubgroup', params);
    }

    getChTypeToProgramList(params) {
        return this.doPut('ch/getChTypeToProgramList', params);
    }

    saveUpdateChTypeToProgram(params) {
        return this.doPut('ch/saveUpdateChTypeToProgram', params);
    }

    deleteChTypeToProgram(params) {
        return this.doPut('ch/deleteChTypeToProgram', params);
    }

    getChTypeToApprovalGroupList(params) {
        return this.doPut('ch/getChTypeToApprovalGroupList', params);
    }

    saveUpdateChTypeToApprovalGroup(params) {
        return this.doPut('ch/saveUpdateChTypeToApprovalGroup', params);
    }

    getNcTypeListForChildrenAndParentBU(params) {
        return this.doPut('nc/getNcTypeListForChildrenAndParentBU', params);
    }

    deleteChTypeToApprovalGroup(params) {
        return this.doPut('ch/deleteChTypeToApprovalGroup', params);
    }

    getAllocatedBasedOnLetterForProduct(params) {
        return this.doPut('ch/getChSerialMasterFromChSerialProduct', params);
    }

    getAllocatedBasedOnLetterForEvaluation(params) {
        return this.doPut('ch/getChSerialMasterFromChSerialEvaluation', params);
    }

    saveChSerialProductPerLetterPerTracebility(params) {
        return this.doPut('ch/saveChSerialProduct', params);
    }

    deleteChSerialProduct(params) {
        return this.doPut('ch/deleteChSerialProduct', params);
    }

    getChSerialProduct(params) {
        return this.doPut('ch/getSerialProduct', params);
    }

    getNextStatusAssignToCh(params) {
        return this.doPut('ch/getNextStatusAssignTo', params);
    }

    processToNextChStatus(params) {
        return this.doPut('ch/processToNextState', params);
    }

    loadComplaintCodeBasedOnChTypeForCh(params) {
        return this.doPut('ch/getComplaintCodeBasedOnChTypeForCh', params);
    }

    loadProductGroupBasedOnChTypeForCh(params) {
        return this.doPut('ch/loadProductGroupBasedOnChTypeForCh', params);
    }

    loadProductSubGroupBasedOnChTypeForCh(params) {
        return this.doPut('ch/loadProductSubGroupBasedOnChTypeForCh', params);
    }

    getEnvironmentCodeList(params) {
        return this.doPut('ch/getEnvironmentCodeList', params);
    }

    getChLetterList(params) {
        return this.doPut('ch/letterList', params);
    }

    saveCaCoForCh(params) {
        return this.doPut('ch/saveChCca', params);
    }

    saveChClosure(params) {
        return this.doPut('ch/saveChClosure', params);
    }

    saveChEvaluation(params) {
        return this.doPut('ch/saveEvaluation', params);
    }

    saveAndCleanupCh(params, cleanup) {
        if (cleanup) {
            return this.doSyncPut('ch/cleanup', params);
        }
    }

    // sortNcApprovals(params) {
    //     return this.doPut('nc/sortApprovals', params);
    // }

    // validateNcApprovedGrp(params) {
    //     return this.doPut('nc/validateApprovedGrp', params);
    // }

    // saveNcTaskPlans(params, hideLoadPanel, sync) {
    //     if (sync) {
    //         return this.doSyncPut('nc/saveNcTaskPlans', params, hideLoadPanel);
    //     } else {
    //         return this.doPut('nc/saveNcTaskPlans', params, hideLoadPanel);
    //     }
    // }

    // getNcTaskPlanTemplate(params) {
    //     return this.doPut('nc/getNcTaskPlanTemplate', params);
    // }

    // saveNcDisposition(params) {
    //     return this.doPut('nc/saveDisposition', params);
    // }

    // saveNcClosure(params) {
    //     return this.doPut('nc/saveClosure', params);
    // }

    // saveAndCleanupNc(params, cleanup) {
    //     if (cleanup) {
    //         return this.doSyncPut('nc/cleanup', params);
    //     }
    // }

    // reassignNc(params) {
    //     return this.doPut('nc/reassigNonconformance', params);
    // }

    //Nonconformance
    // TODO Remove
    getNcList(params) {
        return this.doPut('nc/list', params);
    }

    queryNcList(params) {
        return this.doPut('nc/queryNCList', params);
    }

    getNcRecord(params) {
        return this.doPut('nc/get', params);
    }

    splitNcTraceable(params) {
        return this.doPut('nc/splitTraceable', params);
    }

    splitNcLetter(params) {
        return this.doPut('nc/splitLetter', params);
    }

    getNcActionHistoryList(params) {
        return this.doPut('nc/actionHistory', params);
    }

    getNcTypeList(params) {
        return this.doPut('nc/getNcTypes', params);
    }

    getNcTypeListForCodeMaintenance(params) {
        return this.doPut('maint/getNcTypeListForBU', params);
    }

    getCauseCodesForNcType(params) {
        return this.doPut('nc/getCauseCodesForNcType', params);
    }

    getDispositionCodesForNcType(params) {
        return this.doPut('nc/getDispositionCodesForNcType', params);
    }

    findSupplierList(params) {
        return this.doPut('find/supplierList', params);
    }

    saveNcIdentification(params) {
        return this.doPut('nc/createOrUpdate', params);
    }

    holdOrRelNc(params) {
        return this.doPut('nc/holdOrRelease', params);
    }

    reverseNc(params) {
        return this.doPut('nc/reverse', params);
    }

    checkModifyNcline(params) {
        return this.doPut('nc/checkModifyNcline', params);
    }

    checkModifyNclineC(params) {
        return this.doPut('nc/checkModifyNclineC', params);
    }

    checkModifyNclineD(params) {
        return this.doPut('nc/checkModifyNclineD', params);
    }

    saveNcDiscrepancy(params) {
        return this.doPut('nc/saveDiscrepancy', params);
    }

    getNcSerialMaster(params) {
        return this.doPut('nc/getNcSerialMasterList', params);
    }

    getAllocatedBasedOnLetter(params) {
        return this.doPut('nc/getNcSerialMasterFromNcSerialCreate', params);
    }

    getAllocatedBasedOnLetterForDisp(params) {
        return this.doPut('nc/getNcSerialMasterFromNcSerialDisp', params);
    }

    getAllocatedBasedOnLetterForCls(params) {
        return this.doPut('nc/getNcSerialMasterFromNcSerialCls', params);
    }

    saveNcSerialCreatePerLetterPerTracebility(params) {
        return this.doPut('nc/saveNcSerialCreate', params);
    }

    saveNcSerialDispPerLetterPerTracebility(params) {
        return this.doPut('nc/saveNcSerialDisp', params);
    }

    saveNcSerialClsPerLetterPerTracebility(params) {
        return this.doPut('nc/saveNcSerialCls', params);
    }

    deleteNcSerialCreate(params) {
        return this.doPut('nc/deleteNcSerialCreate', params);
    }

    deleteNcSerialDisp(params) {
        return this.doPut('nc/deleteNcSerialDisp', params);
    }

    deleteNcSerialCls(params) {
        return this.doPut('nc/deleteNcSerialCls', params);
    }

    validatePartNum(params) {
        return this.doPut('validatePn', params);
    }

    getPartDetail(params) {
        return this.doPut('getPartDetail', params);
    }

    getDefectCodesBasedOnProcCodeForNc(params) {
        return this.doPut('nc/getDefectCodesFromProcessCode', params);
    }

    getDefectCodeBasedOnDefLocationForNc(params) {
        return this.doPut('nc/getDefectCodeBasedOnDefLocationForNc', params);
    }

    getDefectCodeBasedOnFactoryForNc(params) {
        return this.doPut('nc/getDefectCodeBasedOnFactoryForNc', params);
    }

    getDefectCodeBasedOnType(params) {
        return this.doPut('nc/getDefectCodes', params);
    }

    validateSerialAllotment(params) {
        return this.doPut('nc/validateSerialAllotment', params);
    }

    validateSerialAllotmentForCh(params) {
        return this.doPut('ch/validateSerialAllotment', params);
    }

    processToNextNcStatus(params) {
        return this.doPut('nc/processToNextNcState', params);
    }

    saveCaCoForNc(params) {
        return this.doPut('nc/saveCaCoForNc', params);
    }

    sortNcApprovals(params) {
        return this.doPut('nc/sortApprovals', params);
    }

    validateNcApprovedGrp(params) {
        return this.doPut('nc/validateApprovedGrp', params);
    }

    saveNcTaskPlans(params, hideLoadPanel, sync) {
        if (sync) {
            return this.doSyncPut('nc/saveNcTaskPlans', params, hideLoadPanel);
        } else {
            return this.doPut('nc/saveNcTaskPlans', params, hideLoadPanel);
        }
    }

    getNcTaskPlanTemplate(params) {
        return this.doPut('nc/getNcTaskPlanTemplate', params);
    }
    getNcTypeTaskPlanTemplates(params) {
        return this.doPut('nc/getNcTypeTaskPlanTemplateList', params);
    }

    getNcTaskPlanTemplateList(params) {
        return this.doPut('nc/getNcTaskPlanTemplateList', params);
    }

    getConfirmationChildNcSaving(params) {
        return this.doPut('nc/confirmChildNcSave', params);
    }

    getConfirmationChildNcSavingForDiscrepancy(params) {
        return this.doPut('nc/confirmChildNcSaveforDiscrepancy', params);
    }

    saveNcDisposition(params) {
        return this.doPut('nc/saveDisposition', params);
    }

    saveNcClosure(params) {
        return this.doPut('nc/saveClosure', params);
    }

    getNcClsLetter(params) {
        return this.doPut('nc/getClsLetter', params);
    }

    getNcCaCoLetter(params) {
        return this.doPut('nc/getCaCoLetter', params);
    }
    unlockNc(params, cleanup) {
        if (cleanup) {
            return this.doSyncPut('Nonconformances/Unlock', params);
        } else {
            return this.doPut('Nonconformances/Unlock', params);
        }
    }

    saveAndCleanupNc(params, cleanup) {
        if (cleanup) {
            return this.doSyncPut('nc/cleanup', params);
        }
    }

    reassignNc(params) {
        return this.doPut('nc/reassigNonconformance', params);
    }

    getNcMutipleReceivers(params) {
        return this.doPut('nc/getNcMutipleReceivers', params);
    }

    saveNcMutipleReceivers(params) {
        return this.doPut('nc/saveNcMutipleReceivers', params);
    }

    findAssigneeList(params) {
        return this.doPut('find/Assignee', params);
    }

    updateNCApprovalComment(params) {
        return this.doPut('nc/saveUpdateApprovalComments', params);
    }

    validateAssignToData(params, hideLoadPanel) {
        if (hideLoadPanel) {
            return this.doPut('nc/validateAssignTo', params, hideLoadPanel);
        } else {
            return this.doPut('nc/validateAssignTo', params);
        }
    }

    validateLoginId(params, hideLoadPanel) {
        if (hideLoadPanel) {
            return this.doPut('nc/validateLoginId', params, hideLoadPanel);
        } else {
            return this.doPut('nc/validateLoginId', params);
        }
    }

    getApprGroupsIds(params) {
        return this.doPut('ac/getApprGroupsIds', params);
    }

    validateNcWorkFlow(params) {
        return this.doPut('nc/validateNcWorkFlow', params);
    }

    updateNcPhysicalAccountability(params) {
        return this.doPut('nc/updatePhysicalAccountability', params);
    }

    getApprovalData(params) {
        return this.doPut('nc/getLoginidListForApprovalGroup', params);
    }

    getNCApprovals(params) {
        return this.doPut('nc/ApprovalsList', params);
    }

    getReceiverTracebility(params) {
        return this.doPut('getReceiverTracebility', params);
    }

    autoAllocateReceiverTracebility(params) {
        return this.doPut('nc/autoAllocateReceiverTracebility', params);
    }

    saveReceiverTracebilityToNcSerialMasterAndNcSerialCreate(params) {
        return this.doPut('nc/saveReceiverTracebilityToNcSerialMasterAndNcSerialCreate', params);
    }

    getAssociatedWorkOrders(params) {
        return this.doPut('nc/getAssociatedWorkOrders', params);
    }

    getNcSerialList(params) {
        return this.doPut('nc/getNcSerialList', params);
    }

    getGSerialAssignRecordsForWos(params) {
        return this.doPut('wo/getGSerialAssignRecordsForWos', params);
    }

    updateAssociatedWorkOrders(params) {
        return this.doPut('nc/updateAssociatedWorkOrders', params);
    }

    getTotalNcQtyForLinkedNC(params) {
        return this.doPut('nc/getTotalNcQtyForLinkedNC', params);
    }

    ncTypeHistoryList(params) {
        return this.doPut('nc/getNcTypeHistList', params);
    }

    ncApprovalGroupByNcTypeList(params) {
        return this.doPut('nc/getApprovalGroupByNcType', params);
    }

    createUpdateDeleteNcApproval(params) {
        return this.doPut('nc/createUpdateDeleteNcApproval', params);
    }

    getDispositionCodeListForNcType(params) {
        return this.doPut('nc/getDispositionCodeListForNcType', params);
    }

    getTaskPlanTemplateListForNcType(params) {
        return this.doPut('nc/getTaskPlanTemplateListForNcType', params);
    }

    updateTaskPlanTemplateListForNcType(params) {
        return this.doPut('nc/updateTaskPlanTemplateListForNcType', params);
    }

    getNcProcessReportTypeRecordsList(params) {
        return this.doPut('nc/getNcProcessReportTypeRecordsList', params);
    }

    getNcTypeToNcProcessReportType(params) {
        return this.doPut('nc/getNcTypeToNcProcessReportTypeList', params);
    }

    createUpdateDeleteNcTypeToNcProcReportType(params) {
        return this.doPut('nc/createUpdateDeleteNcTypeToNcProcReportType', params);
    }

    getNcTypeToCauseCodeList(params) {
        return this.doPut('nc/getNcTypeToCauseCodeList', params);
    }

    createUpdateDeleteNcTypeToCauseCodeList(params) {
        return this.doPut('nc/createUpdateDeleteNcTypeToCauseCodeList', params);
    }

    getNcTypeToDefectCodeList(params) {
        return this.doPut('nc/getNcTypeToDefectCodeList', params);
    }

    createUpdateDeleteNcTypeToDefectCodeList(params) {
        return this.doPut('nc/createUpdateDeleteNcTypeToDefectCodeList', params);
    }

    getNcTypeToDispositionCodeList(params) {
        return this.doPut('nc/getNcTypeToDispositionCodeList', params);
    }

    createUpdateDeleteNcTypeToDispCodeList(params) {
        return this.doPut('nc/createUpdateDeleteNcTypeToDispCodeList', params);
    }

    deleteNcType(params) {
        return this.doPut('nc/deleteNcTypeRecord', params);
    }

    saveOrUpdateNcType(params) {
        return this.doPut('nc/saveOrUpdateNcType', params);
    }

    getNcVoidList(params) {
        return this.doPut('nc/getNcVoidData', params);
    }

    voidNonconformance(params) {
        return this.doPut('nc/voidNonconformance', params);
    }

    // NC Popup 75
    getNcPopup75Data(params) {
        return this.doPut('nc/getNcPopup75Data', params);
    }

    saveUpdateNcPopup75DetailData(params) {
        return this.doPut('nc/saveUpdateNcPopup75DetailData', params);
    }

    // NC Popup 37
    getNcPopup67Data(params) {
        return this.doPut('nc/getNcPopup67Data', params);
    }

    updateNcCostPopupData(params) {
        return this.doPut('nc/updateNcCostPopupData', params);
    }

    getPopupListData(params) {
        return this.doPut('nc/getPopupListData', params);
    }

    // DEMO FOR CREE
    createNcFromCreateNcForm(params) {
        return this.doPut('nc/createNcForViaCreateForm', params);
    }

    getNcSerialCreate(params) {
        return this.doPut('nc/getSerialCreate', params);
    }

    //Source Inspection

    querySIList(params) {
        return this.doPut('Si/querySIList', params);
    }

    getSIRecord(params) {
        return this.doPut('Si/getSIRecords', params);
    }

    getSIVendor(params) {
        return this.doPut('Si/getSIRecords', params);
    }

    setSICreate(params) {
        return this.doPut('Si/create', params);
    }

    getSIConfig(params) {
        return this.doPut('Si/createBegin', params);
    }

    // getRiSetup(params) {
    //     return this.getSIConfig(params); // This is re-added because code relied upon this function but this got removed, rather than track down every place it is used.
    // }

    getSiIdentiData(params) {
        return this.doPut('Si/getSiIdentification', params);
    }

    saveInspection(saveRequest, hideLoadPanel, sync) {
        if (sync) { //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut('Si/cleanup', saveRequest, hideLoadPanel); //Supress loading panel if just rowsaving. cleanup performs save, unlock and logout.
        } else {
            return this.doPut('Si/save', saveRequest, hideLoadPanel); //Supress loading panel if just rowsaving.
        }
    }

    reassignSi(params) {
        return this.doPut('Si/reassigSi', params);
    }

    getSiStandardText(params) {
        return this.doPut('Si/standardText', params);
    }

    getInitiatedCritData(params) {
        return this.doPut('Si/criteriaInitiate', params);
    }

    unlockSourceInspection(params, cleanup) {
        if (cleanup) {
            return this.doSyncPut('Si/unlockLogout', params);
        } else {
            return this.doPut('Si/unlock', params);
        }
    }

    lockSourceInspection(params) {
        return this.doPut('Si/lock', params, true);
    }

    //Receiving Inspection

    getPoClauseDetailData(params) {
        return this.doPut('Si/getPoClauseDetailList', params);
    }

    getProcessMonthlyResultsData(params) {
        return this.doPut('SupplierPerformance/calculateSupplierRating', params);
    }

    //SupplierMaster
    getSupplierStatus(request) {
        return this.doPut('supplierMaster/supplierStatus/list', request);
    }

    saveSupplierStatus(request, hideLoadPanel) {
        return this.doPut('supplierMaster/supplierStatus/update', request, hideLoadPanel);
    }

    //TODO remove supplier site retrieval
    getSupplierSites(request) {
        return this.doPut('sm/getSupplierSites', request);
    }

    getSupplierDefaultContacts(params) {
        return this.doPut('sm/getDefaultInternalContacts', params);
    }

    getCurrentRating(request) {
        return this.doPut('SupplierPerformance/getCurrentRatings', request);
    }

    getProcessCapabilities(request) {
        return this.doPut('supplierMaster/supplierProcessCapability/list', request);
    }

    updateProcessCapabilities(request, hideLoadPanel) {
        return this.doPut('supplierMaster/supplierProcessCapability/update', request, hideLoadPanel);
    }

    getSrProcessCodes() {
        return this.doPut('supplierMaster/processCodes');
    }

    getSupplierName(params) {
        return this.doPut('SupplierPerformance/validateSupplier', params, true);
    }

    getSurveyRecord(params) {
        return this.doPut('sm/getSurveyRecord', params);
    }

    saveSurveyRecord(params) {
        return this.doPut('sm/saveSurveyRecord', params);
    }

    saveReportSetupRecord(params) {
        return this.doPut('sm/saveReportSetupRecord', params);
    }

    getSrConfigurationDetails(request) {
        return this.doPut('sm/getSrConfigurationDetails', request);
    }

    getSupplierRecovery(params) {
        return this.doPut('supplierMaster/supplierRecoveryList', params);
    }

    getSupplierSubtiers(request) {
        return this.doPut('supplierMaster/getSubtierSuppliers', request);
    }

    getSupplierSubtiersList(request) {
        return this.doPut('supplierMaster/getSubtierSuppliersList', request);
    }

    addSupplierSubtier(request) {
        return this.doPut('supplierMaster/addSubtierSupplier', request);
    }

    delSupplierSubtier(request) {
        return this.doPut('supplierMaster/delSubtierSupplier', request);
    }

    getSupplierListData(params) {
        return this.doPut('supplierMaster/getSupplierList', params);
    }

    getSupplierBySiteCode(request) {
        return this.doPut('supplierMaster/getSupplierBySiteCode', request);
    }

    getSMList(params) {
        return this.doPut('sm/list', params);
    }

    getSMRecord(params) {
        return this.doPut('sm/get', params);
    }

    saveUserSavedQuery(params) {
        return this.doPut('sm/saveUserSavedQuery', params);
    }

    // getUserSavedQueries(params) {
    //     return this.doPut('sm/getUserSavedQueries', params);
    // }

    deleteUserSavedQuery(params) {
        return this.doPut('sm/deleteUserSavedQuery', params);
    }

    getSMRatingHistory(params) {
        return this.doPut('SupplierPerformance/getRatingHistory', params);
    }

    /**Part Certification---Start */
    getSMPartCertification(params) {
        return this.doPut('sm/supplierPartCertifications/list', params);
    }

    updatePartCertification(params, hideLoadPanel) {
        return this.doPut('sm/supplierPartCertifications/update', params, hideLoadPanel);
    }

    validatePartAndMfgPart(params, hideLoadPanel) {
        return this.doPut('sm/validatePart', params, hideLoadPanel);
    }

    getPnCertParams(params, hideLoadPanel) {
        return this.doPut('sm/supplierPartCertifications/params', params, hideLoadPanel);
    }

    getPartNumberList(params) {
        return this.doPut('find/partNumberList', params);
    }

    /**Part Certification---End */

    getPurchasingDetailList(params) {
        const userData = this.getUser().getUserData();
        let internalUser = (userData.restrictSupplier == null ? true : false);
        params.internalUser = internalUser;
        return this.doPut('SupplierManagement/getPurchasingDetailList', params);
    }

    getPurchasingDetailClauseList(params) {
        return this.doPut('SupplierManagement/getPurchasingDetailClauseCodeList', params);
    }

    getPurchasingDetail(params) {
        return this.doPut('SupplierManagement/getPurchasingDetail', params);
    }

    deletePO(params) {
        return this.doPut('SupplierManagement/deletePO', params);
    }

    reactivatePO(params) {
        return this.doPut('SupplierManagement/reactivatePO', params);
    }

    getInspectionPlans(params) {
        return this.doPut('SupplierManagement/getInspectionPlans', params);
    }

    getPoAuditTrail(params) {
        return this.doPut('SupplierManagement/getPoAuditTrail', params);
    }

    getFullPoAuditTrail(params) {
        return this.doPut('SupplierManagement/getFullPoAuditTrail', params);
    }

    saveSmRecord(params) {
        return this.doPut('sm/createOrUpdate', params);
    }

    deleteSmRecord(params) {
        return this.doPut('sm/supplier/delete', params);
    }

    reactivateSupplier(params) {
        return this.doPut('sm/reactivateSupplier', params);
    }

    reactivateSmAddress(params) {
        return this.doPut('sm/reactivateSiteDetails', params);
    }

    saveSmAddress(params) {
        return this.doPut('sm/createOrUpdateSiteDetails', params);
    }

    getSiteDetails(params) {
        return this.doPut('supplierMaster/getSiteDetails', params);
    }

    getSiteDetailsList(params) {
        return this.doPut('sm/getSiteDetailsList', params);
    }

    getReportSetupRecord(params) {
        return this.doPut('sm/getReportSetupRecord', params);
    }

    sendPerformanceReport(params) {
        return this.doPut('SupplierPerformance/sendReport', params);
    }

    processMassUpdate(params) {
        return this.doPut('SupplierManagement/purchasingDetailMassUpdate', params);
    }

    processClauseDelete(params) {
        return this.doPut('SupplierManagement/deletePurchasingDetailClause', params);
    }

    processClauseInsert(params) {
        return this.doPut('SupplierManagement/createPurchasingDetailClause', params);
    }

    updatePurchaseDetail(params) {
        return this.doPut('SupplierManagement/purchasingDetailUpdate', params);
    }

    getRouteCodeList(params) {
        return this.doPut('SupplierManagement/getRouteCodeList', params);
    }

    getSupplierRecoveryDocumentTypeList(params) {
        return this.doPut('supplierMaster/getSupplierRecoveryDocumentTypeList', params);
    }

    getMonthlyResultsLists(params) {
        return this.doPut('SupplierPerformance/getMonthlyResults', params);
    }
    getMonthlyResultsByCalcTypeLists(params) {
        return this.doPut('SupplierPerformance/getMonthlyResultsByCalcType', params);
    }
    getPartStatusList(params) {
        return this.doPut('sm/partStatusList', params);
    }

    savePartStatus(params) {
        return this.doPut('sm/savePartStatus', params);
    }

    getHostOrganizationList(params) {
        return this.doPut('sm/getHostOrganization', params);
    }

    processPartStatusMassUpdate(params) {
        return this.doPut('sm/partStatusMassUpdate', params);
    }

    getEffectiveDateFlags(params) {
        return this.doPut('sm/getEffectiveDateFlags', params);
    }

    deletePartStatus(params) {
        return this.doPut('sm/deletePartStatus', params);
    }

    saveQualitativeAnalysisData(params) {
        return this.doPut('sm/updateSrQICRanks', params);
    }

    getSrQicRanksAudit(params) {
        return this.doPut('sm/getSrQICRanksAudit', params);
    }

    getLetterSetupList(params) {
        return this.doPut('supplierCommunication/getLetterSetupList', params);
    }
    getLetterSetupDetails(params, hideLoadPanel = false) {
        return this.doPut('supplierCommunication/getLetterSetupDetails', params, hideLoadPanel);
    }
    deleteLetterSetup(params) {
        return this.doPut('supplierCommunication/deleteLetterSetup', params);
    }
    saveLetterSetup(params) {
        return this.doPut('supplierCommunication/saveLetterSetup', params);
    }
    checkForDuplicateLetterType(params) {
        return this.doPut('supplierCommunication/checkForDuplicateLetterType', params);
    }
    getCommodityStatus(params) {
        return this.doPut('sm/getCommodityStatus', params);
    }

    getCommodityStatusList(params) {
        return this.doPut('sm/commodityStatusList', params);
    }

    saveCommodityStatus(params) {
        return this.doPut('sm/saveCommodityStatus/', params);
    }

    processCommodityStatusMassUpdate(params) {
        return this.doPut('sm/commodityStatusMassUpdate', params);
    }

    deleteCommodityStatus(params) {
        return this.doPut('sm/deleteCommodityStatus', params);
    }

    getCommCodeList(params) {
        return this.doPut('sm/getCommCodeList', params);
    }

    getQualitativeAnalysisData(params) {
        return this.doPut('sm/getQualitativeAnalysisData', params);
    }

    getDmDocumentList(params) {
        return this.doPut('sm/dmDocumentList', params);
    }

    downloadDmDocument(params) {
        return this.doPut('sm/downloadDMDocument', params);
    }

    downloadDmDocumentGET(params) {
        return this.doGet('sm/DMDocumentGET', params);
    }

    getMaxDmRepository(params) {
        return this.doPut('sm/getMaxDmRepository', params);
    }

    getDmRepository(params) {
        return this.doPut('sm/getDmRepository', params);
    }

    getMaxDmDocument(params) {
        return this.doPut('sm/getMaxDmDocument', params);
    }

    getDmDocument(params) {
        return this.doPut('sm/getDmDocument', params);
    }

    sortDmApprovals(params) {
        return this.doPut('dm/sortDmApprovals', params);
    }

    getDmApprovals(params) {
        return this.doPut('dm/ApprovalsList', params);
    }

    addDmDocument(params) {
        return this.doPut('sm/addDmDocument', params);
    }

    saveGTaskPlans(params) {
        return this.doPut('g/saveGTaskPlans', params);
    }

    completeOrReopenTasks(params) {
        return this.doPut('g/completeOrReopenTasks', params);
    }

    getZNextId(params) {
        return this.doPut('sm/getZNextId', params);
    }

    getGVendor(params) {
        return this.doPut('sm/getGVendor', params);
    }

    addGDmVendorRel(params) {
        return this.doPut('sm/addGDmVendorRel', params);
    }

    deleteGDmVendorRel(params) {
        return this.doPut('sm/deleteGDmVendorRel', params);
    }

    setNcData(result) {
        this.ncData = result;
    }

    getNcData() {
        return this.ncData;
    }

    getDefaultVNumbers() {
        return this.doPut('supplierMaster/getDefaultVNumbers');
    }

    getQuerySetup(params) {
        return this.doPut('query/getQuerySetup', params);
    }

    getUserSavedQueries(params) {
        return this.doPut('query/getUserSavedQueries', params);
    }

    saveUserQuery(params) {
        return this.doPut('query/saveUserQuery', params);
    }

    deleteUserQuery(params) {
        return this.doPut('query/deleteUserQuery', params);
    }

    getMemoText(params) {
        return this.doPut('getMemoText', params);
    }

    getActionCountData(params) {
        return this.doPut('dashboard/getActionCounts', params);
    }

    getSupplierDashboard(params) {
        return this.doPut('dashboard/getSupplierRatingSummary', params);
    }

    getCharts(params) {
        return this.doPut('dashboard/getCharts', params);
    }

    loadCharts(params) {
        return this.doPut('dashboard/loadChartData', params);
    }

    deleteChart(params) {
        return this.doPost("dashboard/removeChartFromDashboard", params, true);
    }

    getQueries() {
        return this.doPut("dashboard/getQueries", {});
    }

    getDataManagerDataSources() {
        return this.doPut("dashboard/queryTypes", {});
    }

    getFieldsForQueryType(params) {
        return this.doPut("dashboard/getFieldsForQueryType", params);
    }

    deactivateDataSet(params) {
        return this.doPut("dashboard/deleteQuery", params);
    }

    getQueryDetails(params) {
        return this.doPut("dashboard/getQuery", params);
    }

    saveQuery(params) {
        return this.doPut("dashboard/saveQuery", params);
    }

    updateQuery(params) {
        return this.doPut("dashboard/updateQuery", params);
    }

    getAllFieldOperators(params) {
        return this.doPut("dashboard/getFieldOperators", params);
    }

    getOperatorsForQueryType(params) {
        return this.doPut("query/getQuerySetup", params);
    }

    getSpecificInstructiosForPlan(params) {
        return this.doPut("gd/getSpecificInstructiosForPlan", params);
    }

    getChartsData(params) {
        return this.doPut("dashboard/getCharts", params);
    }

    getChart(params) {
        return this.doPut("dashboard/getChart", params);
    }

    deactivateChart(params) {
        return this.doPut("dashboard/disableChart", params);
    }

    saveChart(params) {
        return this.doPut("dashboard/saveChart", params);
    }

    updateChart(params) {
        return this.doPut("dashboard/updateChart", params);
    }

    addChartToDashboard(params) {
        return this.doPut('dashboard/addChartToDashboard', params);
    }

    removeChartFromDashboard(params) {
        return this.doPut("dashboard/removeChartFromDashboard", params);
    }

    assignChartToDashboard(params) {
        return this.doPut("dashboard/assignChartToDashboard", params);
    }

    refreshChart(params) {
        return this.doPut("dashboard/refreshChart", params);
    }

    loadChartData(params) {
        return this.doPut("dashboard/loadChartData", params);
    }

    getDataForDashboardQuery(params) {
        return this.doPut('dashboard/refreshChartData', params);
    }

    getAllChartsForUserType(params) {
        return this.doPut("dashboard/getCharts", params);
    }

    getAllCharts(params) {
        //return this.doPut("dashboard/listAllCharts", params);
        return this.doPut('dashboard/listAllCharts');
    }

    getDashboardPreferencesForUserType(params) {
        return this.doPut("dashboard/getCharts", params);
    }

    getDataForDashboardChart(params, hideLoadPanel) {
        return this.doPut("dashboard/loadChartData", params, hideLoadPanel);
    }

    getDrillDownData(params) {
        return this.doPut("dashboard/drillDown", params);
    }

    getSerialNumberRange(params) {
        return this.doPut('getSerialNumberRange', params);
    }

    getValidateSerialPattern(params) {
        return this.doPut('validateSerialPattern', params);
    }

    getNextStatusAssignTo(params) {
        return this.doPut('nc/getNextStatusAssignTo', params);
    }

    //find form

    getFactoryList(params) {
        return this.doPut('find/getFactoryCodesPerModule', params);
    }

    getLocationList(params) {
        return this.doPut('find/getLocationCodesPerModule', params);
    }

    getProgramList(params) {
        return this.doPut('find/getProgramCodesPerModule', params);
    }

    getProjectList(params) {
        return this.doPut('find/getProjectCodesPerModule', params);
    }

    getDepartmentList(params) {
        return this.doPut('find/getDepartmentNumber', params);
    }

    getPoNumberList(params) {
        return this.doPut('find/getPoNumberPerModule', params);
    }

    getCustomerList(params) {
        return this.doPut('find/CustomerList', params);
    }

    getLoginIdList(params) {
        return this.doPut('find/getLoginIdList', params);
    }

    getLoginIdForValidation(params) {
        return this.doPut('find/getLoginIdForValidation', params);
    }

    findProductGroupList(params) {
        return this.doPut('find/getProductGroupList', params);
    }

    getProductSubGroupList(params) {
        return this.doPut('find/getProductSubGroupList', params);
    }

    findRouteCodeList(params) {
        return this.doPut('find/getRouteCodes', params);
    }

    findWorkCenterList(params) {
        return this.doPut('find/getWorkCenter', params);
    }

    findProcessCodeList(params) {
        return this.doPut('find/getProcessCodeListPerModule', params);
    }

    findSerialAssignList(params) {
        return this.doPut('find/getSerialAssign', params);
    }

    findNonconformanceList(params) {
        return this.doPut('find/getNonconformanceList', params);
    }

    findReceiverList(params) {
        return this.doPut('find/getReceiverList', params);
    }

    findRepairOrderList(params) {
        return this.doPut('find/getRepairOrder', params);
    }

    getInspectionSkillLevelList(params) {
        return this.doPut('find/getInspectionSkillLevelList', params);
    }

    getDefectCodesList(params) {
        return this.doPut('find/getDefectCodesList', params);
    }

    findOperationList(params) {
        return this.doPut('find/findOperationList', params);
    }

    findCountryCodeList(params) {
        return this.doPut('find/countryCode', params);
    }

    findSecurityGroupList(params) {
        return this.doPut('find/securityGroup', params);
    }

    findSubscriptionIdentifierList(params) {
        return this.doPut('find/subscriptionIdent', params);
    }

    findPersonnelTitleList(params) {
        return this.doPut('find/personnelTitle', params);
    }

    findWorkShiftList(params) {
        return this.doPut('find/workShift', params);
    }

    findRecordLockList(params) {
        return this.doPut('find/recordLock', params);
    }

    findClauseCodeList(params) {
        return this.doPut('find/getClauseCodes', params);
    }

    findSourceCodeList(params) {
        return this.doPut('find/sourceCode', params);
    }

    findWorkOrderOperationStepsList(params) {
        return this.doPut('find/getWorkOrderOperationStepsListFindForm', params);
    }

    //PwAdmins
    getIPPwAdmin() {
        return this.doPut('ip/pwAdmin');
    }

    getAMPwadmin() {
        return this.doPut('audit/getAmPwadmin');
    }

    getNcPwAdmin(params) {
        return this.doPut('nc/pwAdmin', params);
    }

    getChPwAdmin(params) {
        return this.doPut('ch/pwAdmin', params);
    }

    getCaPwAdmin(params) {
        return this.doPut('ca/pwAdmin', params);
    }

    getSiPwAdmin(params) {
        return this.doPut('si/pwAdmin', params);
    }

    getSFEPwAdmin(params) {
        return this.doPut('sf/pwAdmin', params);
    }

    getDmPwAdmin(params) {
        return this.doPut('dm/pwAdmin', params);
    }

    getSnPwAdmin(params) {
        return this.doPut('sn/pwAdmin', params);
    }

    getAcPwAdmin(params) {
        return this.doPut('ac/pwAdmin', params);
    }

    getRiPwAdmin(params) {
        return this.doPut('ri/pwAdmin', params);
    }

    getApqPwAdmin(params) {
        return this.doPut('apq/pwAdmin', params);
    }

    getFmePwAdmin(params) {
        return this.doPut('fme/pwAdmin', params);
    }

    getSpcPwAdmin(params) {
        return this.doPut('spc/pwAdmin', params);
    }

    getSrPwAdmin(params) {
        return this.doPut('sm/pwAdmin', params);
    }

    getRskPwAdmin(params) {
        return this.doPut('rsk/pwAdmin', params);
    }

    //////////// End of PwAdmins

    getDmType(params) {
        return this.doPut('dm/dmType', params);
    }

    getDmTypeList(params) {
        return this.doPut('dm/dmTypeList', params);
    }

    getSnSetup() {
        return this.doPut('sf/snSetup');
    }

    saveSnSetup(params) {
        return this.doPut('deviceApproval/saveSnsetup', params);
    }

    getSnUpperLevelHistory(params) {
        return this.doPut('deviceApproval/snUpperLevelHistory', params);
    }

    // SFE services
    getSFEWorkOrderList(params) {
        return this.doPut('sf/getWorkOrderList', params);
    }

    getOperationNotes(params) {
        return this.doPut('sf/getOperationNotes', params);
    }

    updateOperationNotes(params) {
        return this.doPut('sf/updateOperationNotes', params);
    }

    getOperationsList(params) {
        return this.doPut('getWorkOrderOperationsList', params);
    }

    validateUserSkillLevelForOperation(params) {
        return this.doPut('validateUserSkillLevelForOperation', params);
    }

    getSkillLevelValidation(params) {
        return this.doPut('skillValidation/getSkillLevelValidation', params);
    }

    saveSkillOverride(params) {
        return this.doPut('saveSkillOverride', params);
    }

    checkSkillOverride(params) {
        return this.doPut('skillValidation/checkSkillOverride', params);
    }

    supervisorAuthenticate(params) {
        return this.doPut('sf/supervisorValidate', params);
    }

    supervisorAuthenticateForSamlUsers(params) {
        return this.doPut('sf/supervisorValidateForSamlUsers', params);
    }

    loginAuthenticate(params) {
        return this.doPut('sfe/loginValidate', params);
    }

    getAssignedSerialNumbersForWorkOrder(params) {
        return this.doPut('sf/getAssignedSerialNumbersForWO', params);
    }

    getCustomerData(params) {
        return this.doPut('customer/getCustomer', params);
    }

    getCustomerDefaultSite(params) {
        return this.doPut('customer/getCustomerDefaultSite', params);
    }

    assignSerialNumbersToWO(params) {
        return this.doPut('sf/assignSerialNumbersToWO', params);
    }

    autoGenerateSerialNumbers(params) {
        return this.doPut('sf/autoGenerateSerialNumbers', params);
    }

    autoAssignCustSerialNumbers(params) {
        return this.doPut('sf/autoAssignCustSerialNumbers', params);
    }

    reassignSerialNumbersToWO(params) {
        return this.doPut('sf/reassignSerialNumbersToWO', params);
    }

    unassignSerialNumbersFromWO(params) {
        return this.doPut('sf/unassignSerialNumbersFromWO', params);
    }

    getSFETraceableItemList(params) {
        return this.doPut('sf/getTraceableItemList', params);
    }

    getSFEInstructionData(params) {
        return this.doPut('sf/getInstructionData', params);
    }

    saveClockOnClockOffData(params) {
        return this.doPut('sf/saveClockOnClockOffRecord', params);
    }

    saveMultipleClockOnClockOffData(params) {
        return this.doPut('sf/saveMultipleClockOnClockOffRecord', params);
    }

    saveMultiClockOffRecords(params) {
        return this.doPut('sf/saveMultiClockOffRecords', params);
    }

    getClockedInForWOStep(params) {
        return this.doPut('sfe/getClockedInForWOStep', params);
    }

    getSfeClock(params) {
        return this.doPut('sf/getClockedTime', params);
    }

    saveSFEWitnessData(params) {
        return this.doPut('sf/saveWitnessTrans', params);
    }
    getGSerialAssignRecords(params) {
        return this.doPut('getGSerialAssignRecords', params); // returns 0-n records
    }

    getGSerialAssignRecord(params) {
        return this.doPut('sf/getGSerialAssignRecord', params); // returns single record based off SN, PN & BU
    }

    updateCompletionQuantities(params) {
        return this.doPut('sf/woOperationStepCompletionQtyUpdate', params);
    }

    getSnTransHistForWoStep(params) {
        return this.doPut('getSnTransHistForWoStep', params);
    }

    completeWorkOrderAfterCompeteAllWoSteps(params) {
        return this.doPut('sf/completeWorkOrderAfterCompeteAllWoSteps', params);
    }

    changeWorkOrderStatusToWIPIfRel(params) {
        return this.doPut('sf/changeWorkOrderStatusToWIPIfRel', params);
    }

    getTransactionsHistory(params) {
        return this.doPut('sf/getTransactionsHistory', params);
    }

    clockOnValidation(params) {
        return this.doPut('sf/clockOnValidation', params);
    }

    // SF Query Services
    getSFQuerySetup() {
        return this.doPut('sfquery/getSetup');
    }

    getSFSavedQueries() {
        return this.doPut('sfquery/getSavedQueries');
    }

    getSfeClockState(params) {//can grab other loginId clock states, ex: witnesses.
        if (params) {
            return this.doPut('sf/getClockState', params);
        } else {
            return this.doPut('sf/getClockState', {});
        }
    }

    getItemMasterHold(params) {
        return this.doPut('getItemMasterOnHold', params);
    }

    //Item master
    getItemMasterList(params) {
        return this.doPut('itemMaster/getItemMasterList', params);
    }

    getItemMaster(params, hideLoadPanel) {
        return this.doPut('itemMaster/getItemMaster', params, hideLoadPanel);
    }

    getIntervalControl(params) {
        return this.doPut('itemMaster/getIntervalControl', params);
    }

    saveUpdateIntervalControl(params) {
        return this.doPut('itemMaster/saveUpdateIntervalControl', params);
    }

    getOpportunityCountDataForItemMaster(params) {
        return this.doPut('itemMaster/getOpportunityCountList', params);
    }

    getAlternatePartListForItemMaster(params) {
        return this.doPut('itemMaster/getAlernatePartList', params);
    }

    getItemMasterHoldList(params) {
        return this.doPut('itemMaster/getItemMasterHoldList', params);
    }

    getItemMasterAuditTrail(params) {
        return this.doPut('itemMaster/getItemMasterHoldAuditList', params);
    }

    createOrUpdateItemMaster(params) {
        return this.doPut('itemMaster/createOrUpdateItemMaster', params);
    }

    massUpdateItemMaster(params) {
        return this.doPut('itemMaster/massUpdateItemMaster', params);
    }

    activateDeactivateItemMasterRecord(params) {
        return this.doPut('itemMaster/deactivateActivateItemMasterRecord', params);
    }

    saveOrUpdateOpportunityCount(params) {
        return this.doPut('itemMaster/createOrUpdateOpportunityCount', params);
    }

    deleteOpportunityCount(params) {
        return this.doPut('itemMaster/deleteOpportunityCount', params);
    }

    saveOrUpdateItemMasterHold(params) {
        return this.doPut('itemMaster/holdOrReleasePart', params);
    }
    //Item Master End

    saveSFUserQuery(params) {
        return this.doPut('sfquery/saveUserQuery', params);
    }

    saveSFMachineQuery(params) {
        return this.doPut('sfquery/saveMachineQuery', params);
    }

    deleteSFMachineQuery() {
        return this.doPut('sfquery/deleteMachineQuery');
    }

    // Conditional Format
    getConditionalFormatList(params) {
        return this.doPut('condformat/getList', params);
    }

    deleteConditionalFormat(params) {
        return this.doPut('condformat/delete', params);
    }
    saveConditionalFormat(params) {
        return this.doPut('condformat/save', params);
    }

    getConditionalFormatSetup(params) {
        return this.doPut('condformat/getSetup', params);
    }

    // Find Forms
    findWorkOrderList(params) {
        return this.doPut('sf/findWorkOrderList', params);
    }

    findInventoryItemNumberList(params) {
        return this.doPut('tcm/TcmInventoryListFindForm', params);
    }

    checkWorkOrderAllocationStatus(params) {
        return this.doPut('tcm/checkWorkOrderAllocationStatus', params);
    }

    getShopRecordToolsData(params) {
        return this.doPut('sf/shopRecordTools', params);
    }

    saveSFSessionVars(params) {
        return this.doPut('sf/setSessionVars', params);
    }

    getSFSessionVars(params) {
        return this.doPut('sf/getSessionVars', params);
    }

    findAlternatePartList(params) {
        return this.doPut('find/getAlternatePart', params);
    }

    findSurveyApprovalList(params) {
        return this.doPut('find/findSurveyApprovalList', params);
    }

    findCauseCodeList(params) {
        return this.doPut('find/getCauseCode', params);
    }

    findDefectCodeList(params) {
        return this.doPut('find/getDefectCode', params);
    }

    findDefectLocationList(params) {
        return this.doPut('find/getDefectLocation', params);
    }

    findDispositionCodeList(params) {
        return this.doPut('find/getDispositionCode', params);
    }

    findModelNumberList(params) {
        return this.doPut('find/getModelNumber', params);
    }

    getCaProcessReportSetup(params) {
        return this.doPut('ca/getCaProcessReportSetup', params);
    }

    findSkillLevelList(params) {
        return this.doPut('find/getSkillLevel', params);
    }

    findSkillPersonnelList(params) {
        return this.doPut('find/getSkillPersonnel', params);
    }

    findWarehouseList(params) {
        return this.doPut('find/getWarehouse', params);
    }

    findTaskCodeList(params) {
        return this.doPut('find/getTaskCodeList', params);
    }

    unlockIP(params, cleanup) {
        if (cleanup) {
            return this.doSyncPut('ip/unlockLogout', params);
        } else {
            return this.doPut('Inspection/Unlock', params);
        }
    }
    getCommonRelationList(params) {
        return this.doPut('cm/getCommonRelation', params);
    }
    saveOrUpdateProceduretoCommonRel(params) {
        return this.doPut('cm/saveOrUpdateProceduretoCommonRelation', params);
    }
    findCommonCriteriaIpList(params) {
        return this.doPut('find/getIpCommonCriteriaList', params);
    }
    findCommonCriteriaList(params) {
        return this.doPut('cm/getCommonCalibration', params);
    }
    findCommonCriteriaAmList(params) {
        return this.doPut('find/getAmCommonCriteriaList', params);
    }

    //Traceable Configuration
    getTraceableConfigList(params) {
        return this.doPut('tc/list', params);
    }

    queryTraceableList(params) {
        return this.doPut('tc/queryTcList', params);
    }

    getTraceableConfig(params) {
        return this.doPut('tc/get', params);
    }

    getTraceableDrillDownData(params) {
        return this.doPut('tc/getTcDrillDownData', params);
    }

    filterTraceableConfiguration(params) {
        return this.doPut('tc/filter', params);
    }

    getDrillUpTraceableConfig(params) {
        return this.doPut('tc/drillup', params);
    }

    createTc(params) {
        return this.doPut('tc/create', params);
    }

    getTraceableBOMUpper(params) {
        return this.doPut('tc/getTraceableBOMUpper', params);
    }

    getTraceableBOMDrilldown(params) {
        return this.doPut('tc/getTraceableBOMDrilldown', params);
    }

    getTcLowerAudit(params) {
        return this.doPut('tc/getLowerAudit', params);
    }
    getTcLowerLevelAudit(params) {
        return this.doPut('traceableConfiguration/snLowerLevelAuditTrail', params);
    }

    getValidationResultForUpplorLevel(params) {
        return this.doPut('tc/getValidationResultForUpplorLevel', params);
    }

    getTcUpperLevelAudit(params) {
        return this.doPut('traceableConfiguration/snUpperLevelAuditTrail', params);
    }
    getConfigurationPartRev(params) {
        return this.doPut('tc/getConfigurationPartRev', params);
    }

    getConfigurationForNonTraceableIP(params) {
        return this.doPut('tc/getConfigurationForNonTraceableIP', params);
    }

    getConfigurationForNonTraceableRI(params) {
        return this.doPut('tc/getConfigurationForNonTraceableRI', params);
    }

    getTraceableBOMLower(params) {
        return this.doPut('tc/getTraceableBOMLower', params);
    }

    checkLowerLevelRowInputs(qryParms) {
        return this.doPut('traceableConfiguration/validateLowerLevelRowInputs ', qryParms);
    }

    startWorkOrderOperation(qryParms) {
        return this.doPut('sf/startWorkOrderOperation ', qryParms);
    }

    // Opearation Code Maintenance
    getOperationCodeQueryResult(params) {
        return this.doPut('getOperationCodeQueryResult', params);
    }

    // Specific Instruction
    getSpecificInstructionQueryResult(params) {
        return this.doPut('getspecificinstructionqueryresult', params);
    }

    // Title / Occupation
    getTitleOccupationQueryResult(params) {
        return this.doPut('getTitleOccupationQueryResult', params);
    }

    saveOrUpdateTitleOccupationData(params) {
        return this.doPut('saveOrUpdateTitleOccupationData', params);
    }

    // LoginId
    getLoginIdQueryResult(params) {
        return this.doPut('getloginidqueryresult', params);
    }

    getLoginIdData(params) {
        return this.doPut('getloginiddata', params);
    }

    saveOrUpdateLoginId(params) {
        return this.doPut('saveorupdateloginid', params);
    }

    activateOrDeleteLoginId(params) {
        return this.doPut("activateOrDeleteLoginId", params);
    }

    clearFailedLoginCount(params) {
        return this.doPut("clearfailedlogincount", params);
    }

    getLoginIdCountryCodeAuditTrail(params) {
        return this.doPut("getloginidcountrycodeaudittrail", params);
    }

    getLoginIdAuditTrail(params) {
        return this.doPut("getloginidaudittrail", params);
    }

    massUpdateAcIdBum(params) {
        return this.doPut("massUpdateAcIdBum", params);
    }

    getCurrentBusinessUnitAuditTrail(params) {
        return this.doPut("getcurrentbusinessunitaudittrail", params);
    }

    getAllBusinessUnits(params) {
        return this.doPut("getAllBusinessUnits", params);
    }

    // Supplier Access
    getLoginIdSupplierAccess(params) {
        return this.doPut('getLoginIdSupplierAccess', params);
    }

    getLoginIdSupplierAccessAuditTrail(params) {
        return this.doPut('getLoginIdSupplierAccessAuditTrail', params);
    }

    getLoginIdSupplierAccessAllBusinessUnits(params) {
        return this.doPut('getLoginIdSupplierAccessAllBusinessUnits', params);
    }

    setDefaultLoginIdSupplierAccess(params) {
        return this.doPut('setDefaultLoginIdSupplierAccess', params);
    }

    addLoginIdSupplierAccess(params) {
        return this.doPut('saveOrUpdateLoginIdSupplierAccess', params);
    }

    deleteLoginIdSupplierAccess(params) {
        return this.doPut('deleteLoginIdSupplierAccess', params);
    }

    // Project Access
    getLoginIdProjectAccess(params) {
        return this.doPut('getLoginIdProjectAccess', params);
    }

    getLoginIdProjectAccessAuditTrail(params) {
        return this.doPut('getLoginIdProjectAccessAuditTrail', params);
    }

    getLoginIdProjectAccessAllBusinessUnits(params) {
        return this.doPut('getLoginIdProjectAccessAllBusinessUnits', params);
    }

    addLoginIdProjectAccess(params) {
        return this.doPut('saveOrUpdateLoginIdProjectAccess', params);
    }

    deleteLoginIdProjectAccess(params) {
        return this.doPut('deleteLoginIdProjectAccess', params);
    }

    // Program Code Access

    getLoginIdProgramCodeAccess(params) {
        return this.doPut('getLoginIdProgramCodeAccess', params);
    }

    getLoginIdProgramCodeAccessAuditTrail(params) {
        return this.doPut('getLoginIdProgramCodeAccessAuditTrail', params);
    }

    getLoginIdProgramCodeAccessAllBusinessUnits(params) {
        return this.doPut('getLoginIdProgramCodeAccessAllBusinessUnits', params);
    }

    saveOrUpdateLoginIdProgramCodeAccess(params) {
        return this.doPut('saveOrUpdateLoginIdProgramCodeAccess', params);
    }

    allowOrDenyProjects(params) {
        return this.doPut('allowOrDenyProjects', params);
    }

    saveOrUpdateAccessControlModule(params) {
        return this.doPut('saveaccesscontrolmoduledata', params);
    }

    getOperationCodeAuditTrail(params) {
        return this.doPut('getOperationCodeAuditTrail', params);
    }

    getOperationSkillRelationList(params) {
        return this.doPut('getOperationSkillRelationList', params);
    }

    getOperationDefectRelationList(params) {
        return this.doPut('getOperationDefectRelationList', params);
    }

    saveOrUpdateOperationCodeData(params) {
        return this.doPut('saveOrUpdateOperationCodeData', params);
    }

    saveOrUpdateSpecificInstructionData(params) {
        return this.doPut('saveorupdatespecificinstructiondata', params);
    }

    getRouteCodeRemplateAndOpenWOWaitingOperationRouting(params) {
        return this.doPut('sf/getRouteCodeRemplateAndOpenWOWaitingOperationRouting', params);
    }

    getManufacturingPlanRouteCode(params) {
        return this.doPut('gd/getRouteCodeByManufacturingPlan', params);
    }
    updateRouteCodeTemplateList(params) {
        return this.doPut('sf/updateRouteCodeTemplateList', params);
    }

    updateOpenWOWithOperationRoutingRecords(params) {
        return this.doPut('sf/updateOpenWOWithOperationRoutingRecords', params);
    }

    copyOperationCode(params) {
        return this.doPut('copyOperationCode', params);
    }

    getInfoDrilldownData(params) {
        return this.doPut('find/getInfoDrilldown', params);
    }

    getIpFaiDetailList(params) {
        return this.doPut('IPInspection/getIpFaiDetailList', params);
    }

    getAttachment(params) {
        return this.doPut('getAttachment', params);
    }

    getMemoHistText(params) {
        return this.doPut('getMemoHist', params);
    }

    getAutoLevelsList() {
        return this.doPut('getAutoLevelsList');
    }

    ipInsertCommonCriteria(params) {
        return this.doPut('IPInspection/insertcommoncriteria', params);
    }

    ipDeleteCriteria(params) {
        return this.doPut('IPInspection/delete', params);
    }

    findStandardText(params) {
        return this.doPut('find/findStandardText', params);
    }

    ipInspectionSave(params) {
        return this.doPut('IPInspection/save', params);
    }

    getIpNcHistory(params) {
        return this.doPut('IPInspection/getIpNcHistory', params);
    }

    getNonconformList(params) {
        return this.doPut('nc/getNonconformList', params);
    }

    getNonconformListByWorkorder(params) {
        return this.doPut('nc/getNonconformListByWorkorder', params);
    }

    clearCustomElementIdCache() {
        this.customElementIdCache = {};
    }

    clearCustomElementIdCacheEntry(params) {
        let key = JSON.stringify(params);
        delete this.customElementIdCache[key];
    }

    getAllCustomElements(params) {
        return this.doPut('dataCapture/getAllElements', params).then(result => {
            return result;
        });
    }

    updateRecordsToElementsRelation(params) {
        return this.doPut('dataCapture/updateRecordsToElementsRelation', params);
    }

    //TODO: Delete it if it's not used
    deleteElement(params) {
        return this.doPut('dataCapture/deleteElement', params);
    }

    getCustomDataCaptureActivationStatus(params) {
        return this.doPut('dataCapture/activationStatus', params);
    }

    // updateCustomDataCaptureActivationStatus ( params ) {
    //     return this.doPut( 'dataCapture/activate', params );
    // }

    getSavedCustomDataForAllRevision(params) {
        return this.doPut('sn/dataCapture/getSavedCustomDataForAllRevision', params);
    }

    getSavedCustomElementDataForSn(params) {
        return this.doPut('sn/dataCapture/getSavedData', params);
    }

    getSavedCustomElementDataForSnAll(params) {
        return this.doPut('sn/dataCapture/getSavedDataAll', params);
    }

    saveCustomElementDataForSn(params) {
        return this.doPut('sn/dataCapture/saveData', params);
    }

    deletePieceData(params) {
        return this.doPut('sn/dataCapture/deletePieceData', params);
    }

    getSavedCustomElementDataForNc(params) {
        return this.doPut('nc/dataCapture/getSavedData', params);
    }

    getSavedCustomElementAuditDataForNc(params) {
        return this.doPut('nc/dataCapture/getSavedAuditData', params);
    }

    saveCustomElementDataForNc(params) {
        return this.doPut('nc/dataCapture/saveData', params);
    }

    getSavedCustomElementDataForCh(params) {
        return this.doPut('ch/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForCh(params) {
        return this.doPut('ch/dataCapture/saveData', params);
    }

    getSavedCustomElementDataForAm(params) {
        return this.doPut('am/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForAm(params) {
        return this.doPut('am/dataCapture/saveData', params);
    }

    getSavedCustomElementDataForDM(params) {
        return this.doPut('dm/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForDM(params) {
        return this.doPut('dm/dataCapture/saveData', params);
    }

    getSavedCustomElementDataForCa(params) {
        return this.doPut('ca/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForCa(params) {
        return this.doPut('ca/dataCapture/saveData', params);
    }

    getSavedCustomElementDataForRi(params) {
        return this.doPut('ri/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForRi(params) {
        return this.doPut('ri/dataCapture/saveData', params);
    }

    getSavedCustomElementDataForIp(params) {
        return this.doPut('ip/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForIp(params) {
        return this.doPut('ip/dataCapture/saveData', params);
    }

    //Data segments
    findCustomElement(params) {
        return this.doPut('dataCapture/findElements', params);
    }

    getCustomElementByPk(params) {
        return this.doPut('dataCapture/getElementByPk', params);
    }

    createOrUpdateCustomElement(params) {
        return this.doPut('dataCapture/createOrUpdateCustomElement', params);
    }

    deleteCustomElement(params) {
        return this.doPut('dataCapture/deleteCustomElement', params);
    }

    reactivateCustomElement(params) {
        return this.doPut('dataCapture/reactivateCustomElement', params);
    }

    customElementAuditTrail(params) {
        return this.doPut('dataCapture/dataSegment/auditTrail', params);
    }

    getRelatedSegmentList (params) {
        return this.doPut('itemMaster/getRelatedSegmentList', params);
    }

    saveUpdateRelatedSegment (params) {
        return this.doPut('itemMaster/saveUpdateRelatedSegment', params);
    }

    getMinStepSn(params) {
        return this.doPut('sf/getMinStepSn', params);
    }

    getWorkOrderOperationStep(params) {
        return this.doPut('sf/getWorkOrderOperationStep', params);
    }

    retriveDMDocuments(params) {
        return this.doPut('dv/dmDocumentList', params);
    }

    getDMFamilyViewerList(params) {
        return this.doPut('dm/getDocumentFamilyView', params);
    }

    getDMFamilyViewerListAll(params) {
        return this.doPut('dm/getDocumentFamilyViewAll', params);
    }

    getWorkOrder(params) {
        return this.doPut('getWorkOrder', params);
    }

    getWitnessTransList(params) {//not used, for later witness work.
        return this.doPut('sf/witnessTransList', params);
    }

    getOpNonWitnessedAsssignedSN(params) {
        return this.doPut('sf/OperationNotWitnessedAssignedSNList', params);
    }

    getOpWitnessedComplete(params) {
        return this.doPut('sf/checkOpWitnessedComplete', params);
    }

    getOpNonWitnessedSn(params) {
        return this.doPut('sf/OperationNotWitnessedSNList', params);
    }

    getOpWitnessTransList(params) {
        return this.doPut('sf/getOpWitnessTransList', params);
    }

    getOpWitnessTransListWithLoginIdDetails(params) {
        return this.doPut('sf/getOpWitnessTransListWithLoginIdDetails', params);
    }

    getTcManageIndentureList(params) {
        return this.doPut('getTraceableIndenturedView', params);
    }

    getTraceableIndenturedLists(params) {
        return this.doPut('getTraceableIndenturedLists', params);
    }

    updateGSerialAssign(params) {
        return this.doPut('serial/updateGSerialAssign', params);
    }

    tcUlCompletionValidation(params) {
        return this.doPut('tc/checkUlValidation', params);
    }

    completeTraceableConfigureation(params) {
        return this.doPut('tc/complete', params);
    }

    getPreWOQueryData(params) {
        return this.doPut('getPreWOQueryData', params);
    }

    getWOQueryResult(params) {
        return this.doPut('getWOQueryResult', params);
    }

    saveOrUpdateWorkOrderData(params) {
        return this.doPut('saveOrUpdateWorkOrderData', params);
    }

    woCloseValidation(params) {
        return this.doPut('wo/integration/WOComplete', params);
    }

    //common relation---------------------
    //operation to common relation
    getOperationToCommonCriteria(params) {
        return this.doPut('getOperationToCommonCriteria', params);
    }

    getOperationToCommonCriteriaList(params) {
        return this.doPut('getOperationToCommonCriteriaList', params);
    }

    saveOrUpdateOperationToCommonCriteria(params) {
        return this.doPut('createOrUpdateOperationToCommonCriteria', params);
    }

    deleteOperationToCommonCriteria(params) {
        return this.doPut('deleteOperationToCommonCriteria', params);
    }

    saveMultipleOperationToCommonCriteria(params) {
        return this.doPut('insertMultipleOperationToCommonCriteria', params);
    }

    // Ip Commodity to Common Crit

    getIpCommToCommonCriteria(params) {
        return this.doPut('getIpCommodityToCommonCriteria', params);
    }

    getIpCommodityToCommonCriteriaList(params) {
        return this.doPut('getIpCommodityToCommonCriteriaList', params);
    }

    saveOrUpdateIpCommToCommonCriteria(params) {
        return this.doPut('createOrUpdateIpCommodityToCommonCriteria', params);
    }

    saveMultipleIpCommToCommonCriteria(params) {
        return this.doPut('insertMultipleIpCommodityToCommonCriteria', params);
    }

    deleteIpCommToCommonCriteria(params) {
        return this.doPut('deleteIpCommodityToCommonCriteria', params);
    }

    //part group to common relation
    getPartGroupToCommonCriteriaList(params) {
        return this.doPut('getPartGroupToCommonCriteriaList', params);
    }
    getPartGroupToCommonCriteria(params) {
        return this.doPut('getPartGroupToCommonCriteria', params);
    }
    saveOrUpdatePartGroupToCommonCriteria(params) {
        return this.doPut('createOrUpdatePartGroupToCommonCriteria', params);
    }
    saveMultiplePartGroupToCommonCriteria(params) {
        return this.doPut('insertMultiplePartGroupToCommonCriteria', params);
    }

    deletePartGroupToCommonCriteria(params) {
        return this.doPut('deletePartGroupToCommonCriteria', params);
    }

    //process to common relation
    getIpProcessToCommonCriteriaList(params) {
        return this.doPut('getIpProcessToCommonCriteriaList', params);
    }

    getIpProcessToCommonCriteria(params) {
        return this.doPut('getIpProcessToCommonCriteria', params);
    }

    saveOrUpdateIpProcessToCommonCriteria(params) {
        return this.doPut('createOrUpdateIpProcessToCommonCriteria', params);
    }

    saveMultipleIpProcessToCommonCriteria(params) {
        return this.doPut('insertMultipleIpProcessToCommonCriteria', params);
    }

    deleteIpProcessToCommonCriteria(params) {
        return this.doPut('deleteIpProcessToCommonCriteria', params);
    }

    // IP First Article Inspection
    queryFai(params) {
        return this.doPut('fai/queryFai', params);
    }

    // Ri First Article Inspection
    queryRiFai(params) {
        return this.doPut('ri/queryRiFai', params);
    }

    reProcessForAutomation(params) {
        return this.doPut('ri/reprocessForAutomation', params);
    }

    // getIpSetup() {
    //     return this.doPut('ip/ipSetup');
    // }

    saveFirstReceipt(params) {
        return this.doPut('fai/saveFirstReceipt', params);
    }

    deleteFirstReceipt(params) {
        return this.doPut('fai/deleteFirstReceipt', params);
    }

    getRoutingList(params) {
        return this.doPut('getRoutingList', params);
    }

    getRoutingData(params) {
        return this.doPut('getRoutingData', params);
    }

    saveUpdateRouting(params) {
        return this.doPut('createSaveRoutingData', params);
    }

    deleteRoutingData(params) {
        return this.doPut('deleteRoutingData', params);
    }

    getAllRoutingOpCodes(params) {
        return this.doPut('getAllRoutingOpCodes', params);
    }

    getRoutingOpCodes(params) {
        return this.doPut('getRoutingOpCodes', params);
    }

    reactivateRouting(params) {
        return this.doPut('reactivateRouting', params);
    }

    deleteWorkOrderData(params) {
        return this.doPut('deleteWorkOrderData', params);
    }

    validatePartNumAndPopulateData(params) {
        return this.doPut('wo/validatePartNumAndPopulate', params);
    }

    getWorkOrderNotes(params) {
        return this.doPut('wo/getWorkOrderNotes', params);
    }

    updateWorkOrderNotes(params) {
        return this.doPut('wo/updateWorkOrderNotes', params);
    }

    getWoSerialNumbers(params) {
        return this.doPut('wo/getWoSerialNumbers', params);
    }

    getWoPickList(params) {
        return this.doPut('wo/getWoPickList', params);
    }

    getWoBOM(params) {
        return this.doPut('wo/getWoBOM', params);
    }

    getWoOpStepRel(params) {
        return this.doPut('wo/getWoOpStepRel', params);
    }

    getGWorkOrderOperationStepList(params) {
        return this.doPut('wo/getGWorkOrderOperationStepList', params);
    }

    getRoutingStepRelation(params) {
        return this.doPut('getRoutingStepRelation', params);
    }

    getWorkInstructionList(params) {
        return this.doPut('getWorkInstructionList', params);
    }

    getWorkInstructionChangeEvents(params) {
        return this.doPut('wo/workInstChangeEvents', params);
    }

    deletespecificinstructiondata(params) {
        return this.doPut('deletespecificinstructiondata', params);
    }

    saveUserFavorites(params) {
        return this.doPut('web/setUserFavorites', params);
    }

    getUserFavorites(params) {
        return this.doPut('web/getUserFavorites', params);
    }

    getRoutingAuditList(params) {
        return this.doPut('getRoutingAuditList', params);
    }

    getContractList(params) {
        return this.doPut('ncGeneral/getContractList', params);
    }

    getContractLocationData(params) {
        return this.doPut('ncGeneral/getContractLocationData', params);
    }

    saveContractToLocationCode(params) {
        return this.doPut('ncGeneral/saveContractToLocationCode', params);
    }

    deleteContractToLocationCode(params) {
        return this.doPut('ncGeneral/deleteContractToLocationCode', params);
    }

    getOperationStatusList(params) {
        return this.doPut('cm/getOperationStatusList', params);
    }

    getBinLocationList(params) {
        return this.doPut('cm/getBinLocationList', params);
    }

    saveUpdateBinLocation(params) {
        return this.doPut('cm/updateSaveBinLocation', params);
    }

    getDetectionControlList(params) {
        return this.doPut('cm/getDetectionControlList', params);
    }

    saveUpdateDetectionControl(params) {
        return this.doPut('cm/updateSaveDetectionControl', params);
    }

    getPreventionControlList(params) {
        return this.doPut('cm/getPreventionControlList', params);
    }

    saveUpdatePreventionControl(params) {
        return this.doPut('cm/updateSavePreventionControl', params);
    }

    getFailureModeList(params) {
        return this.doPut('cm/getFailureModeList', params);
    }

    saveUpdateFailureMode(params) {
        return this.doPut('cm/updateSaveFailureMode', params);
    }

    createLogEvent (params) {
        return this.doPut('cm/createLogEvent', params);
    }

    getLogEventSummaryList (params) {
        return this.doPut('cm/getLogEventSummaryList', params);
    }

    getLogEventList (params) {
        return this.doPut('cm/getLogEventList', params);
    }

    getEvent (params) {
        return this.doPut('cm/getEvent', params);
    }

    getEventList (params) {
        return this.doPut('cm/getEventList', params);
    }

    getEventAudit (params) {
        return this.doPut('cm/getEventAudit', params);
    }

    getEventAuditAtRevision (params) {
        return this.doPut('cm/getEventAuditAtRevision', params);
    }

    saveUpdateEvent (params) {
        return this.doPut('cm/updateSaveEvent', params);
    }

    getEventPartNumberRelList (params) {
        return this.doPut('cm/getEventPartNumberRelList', params);
    }

    saveUpdateEventPartNumberRel (params) {
        return this.doPut('cm/saveUpdateEventPartNumberRel', params);
    }

    getEventSegmentRelList (params) {
        return this.doPut('cm/getEventSegmentRelList', params);
    }

    getEventSegmentRelParts (params) {
        return this.doPut('cm/getEventSegmentRelParts', params);
    }

    saveUpdateEventSegmentRel (params) {
        return this.doPut('cm/saveUpdateEventSegmentRel', params);
    }

    getCauseCodeList(params) {
        return this.doPut('cm/getCauseCodeList', params);
    }

    saveUpdateCauseCode(params) {
        return this.doPut('cm/updateSaveCauseCode', params);
    }

    getApprRejectList(params) {
        return this.doPut('cm/getApprRejectList', params);
    }

    updateSaveApprReject(params) {
        return this.doPut('cm/updateSaveApprReject', params);
    }

    saveUpdateCorrectiveActionCode(params) {
        return this.doPut('cm/updateSaveCorrectiveActionCode', params);
    }

    getCorrectiveActionCodeList(params) {
        return this.doPut('cm/getCorrectiveActionCodeList', params);
    }

    saveUpdateDesignAuthority(params) {
        return this.doPut('cm/updateSaveDesignAuthority', params);
    }

    getDesignAuthorityList(params) {
        return this.doPut('cm/getDesignAuthorityList', params);
    }

    //Criteria Classification
    getClassCodeList(params) {
        return this.doPut('cm/getClassCodeList', params);
    }

    updateSaveClassCode(params) {
        return this.doPut('cm/updateSaveClassCode', params);
    }

    //Criteria Status
    getCriteriaStatusList(params) {
        return this.doPut('cm/getCriteriaStatusList', params);
    }

    updateSaveCriteriaStatus(params) {
        return this.doPut('cm/updateSaveCriteriaStatus', params);
    }

    deleteOrReactivateCriteriaStatus(params) {
        return this.doPut('cm/deleteOrReactivateCriteriaStatus', params);
    }

    getCriteriaStatusHist(params) {
        return this.doPut('cm/getCriteriaStatusHist', params);
    }

    //Standart Text
    getStandardTextList(params) {
        return this.doPut('cm/getStandardTextList', params);
    }

    getStandardTextListForCa(params) {
        return this.doPut('cm/getStandardTextListForCa', params);
    }

    updateSaveStandardText(params) {
        return this.doPut('cm/updateSaveStandardText', params);
    }

    //Cost Work Type
    getCostWorkTypeList(params) {
        return this.doPut('cm/getCostWorkTypeList', params);
    }

    updateSaveCostWorkType(params) {
        return this.doPut('cm/updateSaveCostWorkType', params);
    }

    //Customer Type
    getChCustomerTypeList(params) {
        return this.doPut('cm/getCustomerTypeList', params);
    }

    updateSaveCustomerType(params) {
        return this.doPut('cm/updateSaveCustomerType', params);
    }

    //Source Code
    getSourceCodeList(params) {
        return this.doPut('cm/getSourceCodeList', params);
    }

    updateSaveSourceCode(params) {
        return this.doPut('cm/updateSaveSourceCode', params);
    }

    getContractProgramData(params) {
        return this.doPut('ncGeneral/getContractProgramData', params);
    }

    deleteContractToProgramCode(params) {
        return this.doPut('ncGeneral/deleteContractToProgramCode', params);
    }

    saveContractToProgramCode(params) {
        return this.doPut('ncGeneral/saveContractToProgramCode', params);
    }

    saveUpdateDispositionCode(params) {
        return this.doPut('cm/updateSaveDispositionCode', params);
    }

    // Security Group List
    getSecurityGroupList(params) {
        return this.doPut('getsecuritygrouplist', params);
    }

    getMenuItemAccessList(params) {
        return this.doPut('getmenuitemaccesslist', params);
    }

    saveMenuItemAccessList(params) {
        return this.doPut('savemenuitemaccesslist', params);
    }

    saveUpdateDefectCode(params) {
        return this.doPut('cm/updateSaveDefectCode', params);
    }

    getDefectLocationDefectData(params) {
        return this.doPut('ncGeneral/getDefectLocationDefectData', params);
    }

    getNcdefectLocationList(params) {
        return this.doPut('ncGeneral/getDefectLocationList', params);
    }

    deleteDefectLocationToDefectCode(params) {
        return this.doPut('ncGeneral/deleteDefectLocationToDefectCode', params);
    }

    saveDefectLocationToDefectCode(params) {
        return this.doPut('ncGeneral/saveDefectLocationToDefectCode', params);
    }

    getDefectLocationList(params) {
        return this.doPut('cm/getDefectLocationList', params);
    }

    saveUpdateDefectLocation(params) {
        return this.doPut('cm/updateSaveDefectLocation', params);
    }

    saveUpdateStandardClosure(params) {
        return this.doPut('cm/updateSaveStandardClosure', params);
    }

    getStandardClosureList(params) {
        return this.doPut('cm/getStandardClosureList', params);
    }

    getStandardDispositionList(params) {
        return this.doPut('cm/getStandardDispositionList', params);
    }

    saveUpdateStandardDisposition(params) {
        return this.doPut('cm/updateSaveStandardDisposition', params);
    }

    saveUpdateTaskCode(params) {
        return this.doPut('cm/updateSaveTaskCode', params);
    }

    getTaskCodeList(params) {
        return this.doPut('cm/getTaskCodeList', params);
    }

    getNcTaskPlanTemplateNameData(params) {
        return this.doPut('ncGeneral/getNcTaskPlanTemplateNameData', params);
    }

    getTemplateNameList(params) {
        return this.doPut('ncGeneral/getTemplateNameList', params);
    }

    saveNcTaskPlanTaskCodeTemplate(params) {
        return this.doPut('ncGeneral/saveNcTaskPlanTaskCodeTemplate', params);
    }

    deleteTaskCodeTemplateData(params) {
        return this.doPut('ncGeneral/deleteTaskCodeTemplateData', params);
    }

    saveTaskPlanUpperData(params) {
        return this.doPut('ncGeneral/saveTaskPlanUpperData', params);
    }

    deleteTaskPlanUpperData(params) {
        return this.doPut('ncGeneral/deleteTaskPlanUpperData', params);
    }

    saveUpdateComplaintCode(params) {
        return this.doPut('cm/updateSaveComplaintCode', params);
    }

    getComplaintCodeList(params) {
        return this.doPut('cm/getComplaintCodeList', params);
    }

    findComplaintCodeList(params) {
        return this.doPut('find/complaintCodeList', params);
    }

    //CH Process Report Type
    getChProcessReportList(params) {
        return this.doPut('ch/getChProcessReportList', params);
    }

    updateSaveChProcessReport(params) {
        return this.doPut('ch/updateSaveChProcessReport', params);
    }

    getDefectList(params) {
        return this.doPut('ncGeneral/getDefectList', params);
    }

    getDefectFactoryData(params) {
        return this.doPut('ncGeneral/getDefectFactoryData', params);
    }

    saveDefectToFactoryCode(params) {
        return this.doPut('ncGeneral/saveDefectToFactoryCode', params);
    }

    deleteDefectToFactoryCode(params) {
        return this.doPut('ncGeneral/deleteDefectToFactoryCode', params);
    }

    saveUpdateWorkCenter(params) {
        return this.doPut('cm/updateSaveWorkCenter', params);
    }

    getModuleSetupData(params) {
        return this.doPut('getmodulesetupdata', params);
    }

    saveOrUpdateNonConformanceModule(params) {
        return this.doPut('savenonconformancemoduledata', params);
    }

    getWorkOrderTypeList(params) {
        return this.doPut('cm/getWorkOrderTypeList', params);
    }

    saveUpdateWorkOrderType(params) {
        return this.doPut('cm/updateSaveWorkOrderType', params);
    }

    getNcFactoryList(params) {
        return this.doPut('ncGeneral/getFactoryList', params);
    }

    getFactoryDefectData(params) {
        return this.doPut('ncGeneral/getFactoryDefectData', params);
    }

    saveFactoryToDefectCode(params) {
        return this.doPut('ncGeneral/saveFactoryToDefectCode', params);
    }

    deleteFactoryToDefectCode(params) {
        return this.doPut('ncGeneral/deleteFactoryToDefectCode', params);
    }
    saveUpdateProgramCode(params) {
        return this.doPut('cm/updateSaveProgramCode', params);
    }

    getProgramCodeList(params) {
        return this.doPut('cm/getProgramCodeList', params);
    }

    getGdProgramToLoginList(params) {
        return this.doPut('gd/getGdProgramToLoginList', params);
    }

    saveUpdateGdProgramToLogin(params) {
        return this.doPut('gd/saveUpdateGdProgramToLogin', params);
    }

    deleteGdProgramToLogin(params) {
        return this.doPut('gd/deleteGdProgramToLogin', params);
    }

    getContractProjectList(params) {
        return this.doPut('gd/getContractProjectList', params);
    }

    getGdProjectToLoginList(params) {
        return this.doPut('gd/getGdProjectToLoginList', params);
    }

    saveUpdateGdProjectToLogin(params) {
        return this.doPut('gd/saveUpdateGdProjectToLogin', params);
    }

    deleteGdProjectToLogin(params) {
        return this.doPut('gd/deleteGdProjectToLogin', params);
    }

    getProgramToLoginRelList(params) {
        return this.doPut('cm/getProgramToLogin', params);
    }

    saveUpdateProgramToLoginRelList(params) {
        return this.doPut('cm/saveorUpdateProgramToLoginRelation', params);
    }

    deleteGtProgramToLoginRel(params) {
        return this.doPut('cm/deleteGtProgramToLoginRel', params);
    }

    saveUpdateProcessCode(params) {
        return this.doPut('cm/updateSaveProcessCode', params);
    }

    getProcessCodeList(params) {
        return this.doPut('cm/getProcessCodeList', params);
    }

    getAllBusinessUnitsDataForSecurityGroup(params) {
        return this.doPut('getLoginIdSecurityGroupListAllBusinessUnitsData', params);
    }

    getAuditTrailDataForSecurityGroup(params) {
        return this.doPut('getLoginIdSecurityGroupListAuditTrailData', params);
    }

    getSecurityGroupListDataForLoginId(params) {
        return this.doPut('getLoginIdSecurityGroupListData', params);
    }

    saveLoginIdSecurityGroupListData(params) {
        return this.doPut('saveLoginIdSecurityGroupListData', params);
    }

    getFactoryOperationData(params) {
        return this.doPut('ncGeneral/getFactoryOperationData', params);
    }

    saveFactoryToOperationCode(params) {
        return this.doPut('ncGeneral/saveFactoryToOperationCode', params);
    }

    deleteFactoryToOperationCode(params) {
        return this.doPut('ncGeneral/deleteFactoryToOperationCode', params);
    }

    getProcessList(params) {
        return this.doPut('ncGeneral/getProcessList', params);
    }

    getProcessDefectData(params) {
        return this.doPut('ncGeneral/getProcessDefectData', params);
    }

    saveProcessToDefectCode(params) {
        return this.doPut('ncGeneral/saveProcessToDefectCode', params);
    }

    deleteProcessToDefectCode(params) {
        return this.doPut('ncGeneral/deleteProcessToDefectCode', params);
    }

    getProgramCode (params) {
        return this.doPut('cm/getProgramCode', params);
    }

    getNCProgramList(params) {
        return this.doPut('ncGeneral/getProgramList', params);
    }

    getProgramProjectData(params) {
        return this.doPut('ncGeneral/getProgramProjectData', params);
    }

    saveProgramToProjectCode(params) {
        return this.doPut('ncGeneral/saveProgramToProjectCode', params);
    }

    deleteProgramToProjectCode(params) {
        return this.doPut('ncGeneral/deleteProgramToProjectCode', params);
    }

    getNCProjectList(params) {
        return this.doPut('ncGeneral/getProjectList', params);
    }

    getProjectProgramData(params) {
        return this.doPut('ncGeneral/getProjectProgramData', params);
    }

    saveProjectToProgramCode(params) {
        return this.doPut('ncGeneral/saveProjectToProgramCode', params);
    }

    deleteProjectToProgramCode(params) {
        return this.doPut('ncGeneral/deleteProjectToProgramCode', params);
    }

    getProgramNcrApprovalData(params) {
        return this.doPut('ncGeneral/getProgramNcrApprovalData', params);
    }

    saveProgramToNcrApprovalCode(params) {
        return this.doPut('ncGeneral/saveProgramToNcrApprovalCode', params);
    }

    deleteProgramToNcrApprovalCode(params) {
        return this.doPut('ncGeneral/deleteProgramToNcrApprovalCode', params);
    }

    getProjectNcrApprovalData(params) {
        return this.doPut('ncGeneral/getProjectNcrApprovalData', params);
    }

    saveProjectToNcrApprovalCode(params) {
        return this.doPut('ncGeneral/saveProjectToNcrApprovalCode', params);
    }

    deleteProjectToNcrApprovalCode(params) {
        return this.doPut('ncGeneral/deleteProjectToNcrApprovalCode', params);
    }

    getFactoryDispCommentsData(params) {
        return this.doPut('ncGeneral/getFactoryDispCommentsData', params);
    }

    saveFactoryToDispComment(params) {
        return this.doPut('ncGeneral/saveFactoryToDispComment', params);
    }

    deleteFactoryToDispositionComment(params) {
        return this.doPut('ncGeneral/deleteFactoryToDispositionComment', params);
    }

    getNcProcessReportTypeList(params) {
        return this.doPut('nc/getNcProcessReportTypeList', params);
    }

    saveUpdateNcProcessReportType(params) {
        return this.doPut('nc/saveUpdateNcProcessReportType', params);
    }

    getLoginIdExportLicenseList(params) {
        return this.doPut('getLoginIdExportLicenseList', params);
    }

    getDayOfWeekData(params) {
        return this.doPut('getDayOfWeekData', params);
    }

    deleteDayData(params) {
        return this.doPut('deleteDayData', params);
    }

    saveDayData(params) {
        return this.doPut('saveDayData', params);
    }

    getNcListForEsca(params) {
        return this.doPut('ncGeneral/getNcListForEsca', params);
    }

    saveEscalationData(params) {
        return this.doPut('ncGeneral/saveEscalationData', params);
    }

    getNcTypeCaRelation(params) {
        return this.doPut('nc/getNcTypeCaRelation', params);
    }

    getFmeTypeCaRelation(params) {
        return this.doPut('fme/getFmeTypeCaRelation', params);
    }

    getRskTypeCaRelation(params) {
        return this.doPut('rsk/getRskTypeCaRelation', params);
    }

    getCmTypeCaRelation(params) {
        return this.doPut('cm/getCmTypeCaRelation', params);
    }

    findBinLocList(params) {
        return this.doPut('find/binLocationList', params);
    }

    updateNcTypeCaRelation(params) {
        return this.doPut('nc/updateNcTypeCaRelation', params);
    }

    getDepartmentListForCodeMaintenance(params) {
        return this.doPut('cm/getDepartmentListForCodeMaintenance', params);
    }

    getRecordLockQueryResult(params) {
        return this.doPut('getRecordLockQueryResult', params);
    }

    saveOrUpdateDepartmentListForCodeMaintenance(params) {
        return this.doPut('cm/saveOrUpdateDepartmentListForCodeMaintenance', params);
    }

    // Subscription Identifier Maintenance
    getSubscriptionIdentsForCodeMaintenance(params) {
        return this.doPut('cm/getSubscriptionIdentsForCodeMaintenance', params);
    }

    saveOrUpdateSubscriptionIdentForCodeMaintenance(params) {
        return this.doPut('cm/saveOrUpdateSubscriptionIdentForCodeMaintenance', params);
    }

    // Work Shift Maintenance
    getWorkShiftsForCodeMaintenance(params) {
        return this.doPut('cm/getWorkShiftsForCodeMaintenance', params);
    }

    saveOrUpdateWorkShiftForCodeMaintenance(params) {
        return this.doPut('cm/saveOrUpdateWorkShiftForCodeMaintenance', params);
    }

    getCountryCodeQueryResult(params) {
        return this.doPut("cm/getCountryCodeQueryResult", params);
    }

    saveOrUpdateCountryCode(params) {
        return this.doPut("cm/saveOrUpdateCountryCode", params);
    }

    //Record Lock
    getSecurityGroupQueryResult(params) {
        return this.doPut("securityGroup/query", params);
    }

    saveOrUpdateSecurityGroup(params) {
        return this.doPut("securityGroup/saveOrUpdate", params);
    }

    getSecGrpToApprRelList(params) {
        return this.doPut("securityGroup/apprGrpRel/list", params);
    }

    updateSecGrpToApprRel(params) {
        return this.doPut("securityGroup/apprGrpRel/update", params);
    }

    getSecGrpToNcTypeRelList(params) {
        return this.doPut("securityGroup/ncTypeRel/list", params);
    }

    updateSecGrpToNcTypeRel(params) {
        return this.doPut("securityGroup/ncTypeRel/update", params);
    }

    getSecGrpToGtTypeRelList(params) {
        return this.doPut("securityGroup/gtTypeRel/list", params);
    }

    updateSecGrpToGtTypeRel(params) {
        return this.doPut("securityGroup/gtTypeRel/update", params);
    }

    getSecGrpToAmTypeRelList(params) {
        return this.doPut("securityGroup/amTypeRel/list", params);
    }

    updateSecGrpToAmTypeRel(params) {
        return this.doPut("securityGroup/amTypeRel/update", params);
    }

    getSecGrpToCaTypeRelList(params) {
        return this.doPut("securityGroup/caTypeRel/list", params);
    }

    updateSecGrpToCaTypeRel(params) {
        return this.doPut("securityGroup/caTypeRel/update", params);
    }

    getSecGrpToChTypeRelList(params) {
        return this.doPut("securityGroup/chTypeRel/list", params);
    }

    updateSecGrpToChTypeRel(params) {
        return this.doPut("securityGroup/chTypeRel/update", params);
    }

    getSecGrpToDmTypeRelList(params) {
        return this.doPut("securityGroup/dmTypeRel/list", params);
    }

    updateSecGrpToDmTypeRel(params) {
        return this.doPut("securityGroup/dmTypeRel/update", params);
    }

    getSecGrpToSprTypeRelList(params) {
        return this.doPut("securityGroup/sprTypeRel/list", params);
    }

    updateSecGrpToSprTypeRel(params) {
        return this.doPut("securityGroup/sprTypeRel/update", params);
    }

    getSecGrpToDispCdRelList(params) {
        return this.doPut("securityGroup/dispCdRel/list", params);
    }

    updateSecGrpToDispCdRel(params) {
        return this.doPut("securityGroup/dispCdRel/update", params);
    }

    getActiveTypeList(params) {
        return this.doPut("securityGroup/getAllActiveType", params);
    }

    findApprovalGroup(params) {
        return this.doPut("ac/getApprovalGroupsList", params);
    }

    updateApprovalGroup(params) {
        return this.doPut("ac/updateApprovalGroup", params);
    }

    getApprovalLoginIdRelation(params) {
        return this.doPut("ac/getApprGroupsRelationList", params);
    }

    updateApprovalLoginIdRelation(params) {
        return this.doPut("ac/updateApprovalGroupRel", params);
    }

    removeApprovalLoginIdRelation(params) {
        return this.doPut("ac/removeApprovalGroupRel", params);
    }

    getApprGrpRelationOverview(params) {
        return this.doPut("ac/getApprGrpRelationOverview", params);
    }

    copyMenuItemAccess(params) {
        return this.doPut("ac/copyMenuItemAccess", params);
    }

    //Record Lock
    saveOrUpdateRecordLock(params) {
        return this.doPut("saveOrUpdateRecordLock", params);
    }

    unlockRecordLocks(params) {
        return this.doPut("unlockRecordLocks", params);
    }

    deleteRecordLock(params) {
        return this.doPut("deleteRecordLock", params);
    }

    getCustomerMasterQueryResult(params) {
        return this.doPut("cm/getCustomerMasterQueryResult", params);
    }

    getCustomerSites(params) {
        return this.doPut("cm/getCustomerSites", params);
    }

    // RI Group
    getRiSetup(params) {
        return this.doPut("ri/getRiSetup", params);
    }
    getRiSetupVersion(params) {
        return this.doPut("ri/getRiSetupVersion", params);
    }
    saveRiSetup(params) {
        return this.doPut("ri/saveRiSetup", params);
    }

    queryRIList(params) {
        return this.doPut("ri/queryRIList", params);
    }

    getRIIdent(params) {
        return this.doPut("ri/getRiIdentRecord", params);
    }

    deleteOrReactivateRiRecord(params) {
        return this.doPut("ri/deleteOrReactivateRiRecord", params);
    }

    saveRITransactList(params) {
        return this.doPut("ri/saveRiTransactList", params);
    }

    createRiIdentificationRecord(params) {
        return this.doPut('ri/createRiIdentRecord', params);
    }

    updateRiIdentificationRecord(params) {
        return this.doPut("ri/updateRiIdentRecord", params);
    }

    saveUpdateRepairOrder(params) {
        return this.doPut("cm/updateSaveRepairOrder", params);
    }

    getRepairOrderList(params) {
        return this.doPut("cm/getRepairOrderList", params);
    }

    getWorkOrderRepairNumList(params) {
        return this.doPut("cm/getWorkOrderRepairNumList", params);
    }

    getRiCriteriaList(params) {
        return this.doPut("ri/getRiCriteriaList", params);
    }

    getRiSpecCriteriaList(params) {
        return this.doPut("ri/getRiSpecCriteriaList", params);
    }
    getRiCommonCriteriaList(params) {
        return this.doPut("ri/commonCriteriaQuery", params);
    }

    getRiCommonCriteriaUsageList(params) {
        return this.doPut("ri/getRiCommonCriteriaUsageList", params);
    }

    getCommCritDescriptionListsData(params) {
        return this.doPut("ri/getCommonCritDetailDropDownInfo", params);
    }

    getRiCommCritHistory(params) {
        return this.doPut("ri/getRiCommCritHistory", params);
    }

    saveUpdateDeleteRiCommonCriteriaRecord(params) {
        return this.doPut("ri/saveDeleteRiCommonCriteria", params);
    }

    saveUpdateDeleteRiSpecificCriteriaRecord(params) {
        return this.doPut("ri/saveDataRiSpecificCriteria", params);
    }

    getRiMasterRelationQueryResult(params) {
        return this.doPut("ri/riMasterRelationQuery", params);
    }

    getRiSampleLevelListForRiMaster(params) {
        return this.doPut("ri/getRiSampleLevelListForRiMaster", params);
    }

    getIpSampleLevelListForIpMaster(params) {
        return this.doPut("ip/ipSampLevelQuery", params);
    }

    getRiFirstReceiptHistoryList(params) {
        return this.doPut("ri/getRiFirstReceiptHistoryList", params);
    }

    getRiSkipLotHistoryList(params) {
        return this.doPut("ri/getRiSkipLotHistoryList", params);
    }

    saveUpdateDeleteRiMasterRecord(params) {
        return this.doPut("ri/saveUpdateDeleteRiMasterRecord", params);
    }

    deleteOrReactiveIpMasterRecord(params) {
        return this.doPut("ip/deleteOrReactiveIpMasterRecord", params);
    }

    riMasterMassUpdate(params) {
        return this.doPut("ri/riMasterMassUpdate", params);
    }

    saveUpdateRiSampleLevelList(params) {
        return this.doPut("ri/saveUpdateRiSampleLevelList", params);
    }

    saveUpdateIpSampleLevelList(params) {
        return this.doPut("ip/saveUpdateIpSampleLevelList", params);
    }

    getPartFamilies(params) {
        return this.doPut("itemMaster/getPartFamilies", params);
    }

    getRiSampleLevelHistoryList(params) {
        return this.doPut("ri/getRiSampleLevelHistoryList", params);
    }

    getIpSampleLevelHistoryList(params) {
        return this.doPut("ip/getIpSampleLevelHistoryList", params);
    }

    getTcmInventoryListForRiTransacts(params) {
        return this.doPut("ri/getTcmInventoryListForRiTransacts", params);
    }

    getRiInstructionMemoText(params) {
        return this.doPut('RIInspection/memotext', params);
    }

    //AC Business Unit Setup
    getAllBusinessUnitList() {
        return this.doPut("getAllBusinessUnitObjList");
    }

    getDmViewerBusinessUnitObjList(params) {
        return this.doPut("getDmViewerBusinessUnitObjList", params);
    }

    saveOrUpdateBusinessUnit(params) {
        return this.doPut("saveOrUpdateBusinessUnit", params);
    }

    getBusinessUnitHistory(params) {
        return this.doPut("getBusinessUnitHistory", params);
    }

    //Global product Parameters
    getGSetup(params) {
        return this.doPut("gSetup/get", params);
    }

    updateGSetup(params) {
        return this.doPut("gSetup/update", params);
    }

    getGSetupHist() {
        return this.doPut("gSetup/hist");
    }

    // Warehouse
    getWarehouseQueryResult(params) {
        return this.doPut("cm/getWarehouseQueryResult", params);
    }

    saveOrUpdateWarehouse(params) {
        return this.doPut("cm/saveOrUpdateWarehouse", params);
    }

    getWarehouseItemRelationList(params) {
        return this.doPut("cm/getWarehouseItemRelationList", params);
    }

    updateWarehouseItemRelations(params) {
        return this.doPut("cm/updateWarehouseItemRelations", params);
    }

    saveUpdateGeneralCustomerData(params) {
        return this.doPut("cm/saveUpdateGeneralCustomerData", params);
    }

    saveUpdateCustomerAddress(params) {
        return this.doPut("cm/saveUpdateCustomerAddress", params);
    }

    getSecGrpToLoginIdList(params) {
        return this.doPut("securityGroup/loginId/list", params);
    }

    deleteCustomerAddress(params) {
        return this.doPut("cm/deleteCustomerAddress", params);
    }

    saveUpdateFactoryCode(params) {
        return this.doPut('cm/updateSaveFactoryCode', params);
    }

    listFactoryCodes(params) {
        return this.doPut("cm/listFactoryCodes", params);
    }

    saveUpdateCommodityCode(params) {
        return this.doPut('cm/updateSaveCommodityCode', params);
    }

    listCommodityCodes(params) {
        return this.doPut("cm/listCommodityCodes", params);
    }

    saveUpdateCommodityCodeLoginIdRelation(params) {
        return this.doPut('cm/updateSaveCommodityCodeLoginIdRelation', params);
    }

    listCommodityCodeLoginIdRelations(params) {
        return this.doPut('cm/listCommodityCodeLoginIdRelations', params);
    }

    getCustomerSiteContactData(params) {
        return this.doPut("cm/getCustomerSiteContactData", params);
    }

    deleteCustomerContact(params) {
        return this.doPut("cm/deleteCustomerContact", params);
    }

    saveUpdateCustomerContact(params) {
        return this.doPut("cm/saveUpdateCustomerContact", params);
    }

    getToolForBuCreate(params) {
        return this.doPut("getToolForBuCreate", params);
    }

    getCustomerPartRel(params) {
        return this.doPut("customer/getCustomerPartRel", params);
    }

    saveUpdateCustomerPartRel(params) {
        return this.doPut("cm/saveUpdateCustomerPartRel", params);
    }

    deleteCustomerPartRel(params) {
        return this.doPut("cm/deleteCustomerPartRel", params);
    }

    inactivateCustomer(params) {
        return this.doPut("inactivateCustomer", params);
    }

    reactivateCustomer(params) {
        return this.doPut("reactivateCustomer", params);
    }

    getAllowedModules(params) {
        return this.doPut("getAllowedModules", params);
    }

    listClauseCodes(params) {
        return this.doPut('cm/listClauseCodes', params);
    }

    saveOrUpdateClauseCode(params) {
        return this.doPut('cm/updateSaveClauseCode', params);
    }

    deleteOrReactivateClauseCode(params) {
        return this.doPut('cm/deleteOrReactivateClauseCode', params);
    }

    getSfeWorkOrderPriorityListResult(params) {
        return this.doPut('cm/getSfeWorkOrderPriorityList', params);
    }

    updateSaveSfePriority(params) {
        return this.doPut("updateSaveSfePriority", params);
    }

    getSfePriority(params) {
        return this.doPut("getSfePriority", params);
    }

    deleteSfePriority(params) {
        return this.doPut("deleteSfePriority", params);
    }

    saveOrUpdateSfeWorkOrderPriority(params) {
        return this.doPut('cm/saveOrUpdateSfeWorkOrderPriority', params);
    }

    listActionCodes(params) {
        return this.doPut('cm/listActionCodes', params);
    }

    saveOrUpdateActionCode(params) {
        return this.doPut('cm/updateSaveActionCode', params);
    }

    deleteOrReactivateActionCode(params) {
        return this.doPut('cm/deleteOrReactivateActionCode', params);
    }

    listFindingCodes(params) {
        return this.doPut('cm/listFindingCodes', params);
    }

    saveOrUpdateFindingCode(params) {
        return this.doPut('cm/updateSaveFindingCode', params);
    }

    deleteOrReactivateFindingCode(params) {
        return this.doPut('cm/deleteOrReactivateFindingCode', params);
    }

    listCommodityCodeClauseCodeRelations(params) {
        return this.doPut('cm/listCommodityCodeClauseCodeRelations', params);
    }

    saveUpdateCommodityCodeClauseCodeRelation(params) {
        return this.doPut('cm/updateSaveCommodityCodeClauseCodeRelation', params);
    }

    listPartGroups(params) {
        return this.doPut('cm/listPartGroups', params);
    }

    saveUpdatePartGroup(params) {
        return this.doPut('cm/updateSavePartGroup', params);
    }

    listPartGroupClauseCodeRelations(params) {
        return this.doPut('cm/listPartGroupClauseCodeRelations', params);
    }

    saveUpdatePartGroupClauseCodeRelation(params) {
        return this.doPut('cm/updateSavePartGroupClauseCodeRelation', params);
    }

    getExportLicenseQueryResult(params) {
        return this.doPut('exportLicense/query', params);
    }

    getExportLicenseData(params) {
        return this.doPut('exportLicense/get', params);
    }

    saveUpdateExportLicenseData(params) {
        return this.doPut('exportLicense/update', params);
    }

    getExportClassificationForCodeMaintenance(params) {
        return this.doPut('cm/getExportClassificationForCodeMaintenance', params);
    }

    saveOrUpdateExportClassificationForCodeMaintenance(params) {
        return this.doPut('cm/saveOrUpdateExportClassificationForCodeMaintenance', params);
    }

    getAllLowerLevelPartList(params) {
        return this.doPut('tc/getSnBOMLower', params);
    }

    getLowerLevelListByPartNumber(params) {
        return this.doPut('tc/getLowerLevelListByPartNumber', params);
    }

    updateTcBomRecordsForItemMasterTcReqChange(params) {
        return this.doPut('tc/updateTcBomRecordsForItemMasterTcReqChange', params);
    }

    listLocationCodes(params) {
        return this.doPut('cm/getLocationCodeList', params);
    }

    saveUpdateLocationCode(params) {
        return this.doPut('cm/saveOrUpdateLocationCode', params);
    }

    listLocationCodeBinLocations(params) {
        return this.doPut('cm/locCodeBinRelList', params);
    }

    saveUpdateLocationCodeBinLocation(params) {
        return this.doPut('cm/locCodeBinRelUpdate', params);
    }

    getExportLicenseAuditTrailData(params) {
        return this.doPut('exportLicense/auditTrailList', params);
    }
    AmTypeToCommCritAuditList(params) {
        return this.doPut('audit/AmTypeToCommCritAuditList', params);
    }

    saveAMPartGroupToCommonCritData(params) {
        return this.doPut('audit/amPartGroupToCommonCritSaveOrUpdate', params);
    }

    getAMPartGroupToCommonCriteriaList(params) {
        return this.doPut('audit/getAmPartGroupToCommonCritRelList', params);
    }

    getCaActionHistoryList(params) {
        return this.doPut('ca/getCaActionHistoryList', params);
    }

    getCaCodeList(params) {
        return this.doPut('ca/getCaCodeList', params);
    }

    findAuditTypeList(params) {
        return this.doPut('audit/amTypeFindForm', params);
    }

    updateAmCommonCriteria(params) {
        return this.doPut('audit/updateAmCommonCriteria', params);
    }

    getAmCommonCriteriaHistory(params) {
        return this.doPut('audit/getAmCommonCriteriaHist', params);
    }

    saveDmCategoryData(params) {
        return this.doPut('dm/updateDMCategory', params);
    }

    saveUpdateDMTaskCode(params) {
        return this.doPut('cm/updateDMTaskCode', params);
    }

    getDmCategoryList(params) {
        return this.doPut('dm/getDMCategoryList', params);
    }

    deleteOrReactivateDmCategory(params) {
        return this.doPut('dm/deleteOrReactivateDmCategory', params);
    }

    getKeywordList(params) {
        return this.doPut('dm/getGKeyword', params);
    }

    deleteOrReactivateKeywordRecord(params) {
        return this.doPut('dm/deleteKeywordRecord', params);
    }

    saveKeywodFormView(params) {
        return this.doPut('dm/updateKeyword', params);
    }

    queryDmDocument(params) {
        return this.doPut('dm/queryDmDocList', params);
    }

    queryAmSpecificCriteria(params) {
        return this.doPut('audit/getAmSpecificCriteriaList', params);
    }

    updateAmSpecificCriteria(params) {
        return this.doPut('audit/updateAmSpecificCriteria', params);
    }

    getAmSpecificCriteriaHistory(params) {
        return this.doPut('audit/getAmSpecificCriteriaHist', params);
    }

    getAmCriteriaDropDownInfo(params) {
        return this.doPut('audit/getAmCriteriaDropDownInfo', params);
    }

    updateSaveAmTypeRecord(params) {
        return this.doPut('audit/updateSaveAmTypeRecord', params);
    }

    getAuditTypeHistory(params) {
        return this.doPut('audit/getAuditTypeHistory', params);
    }

    getAmTypeToCaTypeList(params) {
        return this.doPut('audit/getAmTypeToCaTypeList', params);
    }

    updateAmTypeToCaType(params) {
        return this.doPut('audit/updateAmTypeToCaType', params);
    }

    getRiPriorityByInspList(params) {
        return this.doPut('ri/getRiPriorityByInspList', params);
    }

    updateRiRecordPriority(params) {
        return this.doPut('ri/updateRiRecordPriority', params);
    }

    getRiMaintainLocByInspList(params) {
        return this.doPut('ri/getRiMaintainLocByInspList', params);
    }

    updateRiRecordLocation(params) {
        return this.doPut('ri/updateRiRecordLocation', params);
    }

    saveUpdateAssetStatus(params) {
        return this.doPut('cm/saveOrUpdateAssetStatusQueryScreen', params);
    }

    deleteAssetStatus(params) {
        return this.doPut("cm/deleteAssetStatusQueryScreen", params);
    }

    listAssetStatus(params) {
        return this.doPut("cm/assetStatusQueryScreen", params);
    }

    saveUpdateAssetCategory(params) {
        return this.doPut('cm/saveOrUpdateAssetCategory', params);
    }

    listAssetCategory(params) {
        return this.doPut("cm/assetCategory", params);
    }

    deleteAssetCategory(params) {
        return this.doPut("cm/deleteOrReActivateAssetCategory", params);
    }

    listAssetClassification(params) {
        return this.doPut("cm/getAssetClassification", params);
    }
    saveUpdateAssetClassification(params) {
        return this.doPut("cm/saveOrUpdateAssetClassification", params);
    }
    deleteAssetClassification(params) {
        return this.doPut("cm/deleteAssetClassification", params);
    }

    listAssetCriticality(params) {
        return this.doPut("cm/assetCriticality", params);
    }
    // saveUpdateAssetCriticality(params) {
    //     return this.doPut("cm/saveOrUpdateAssetCriticality", params);
    // }
    saveUpdateAssetCriticality(params) {
        return this.doPut("cm/saveOrUpdateAssetCriticalityCodes", params);
    }

    deleteAssetCriticality(params) {
        return this.doPut("cm/deleteAssetCriticality", params);
    }

    listAssetLimitation(params) {
        return this.doPut("cm/assetLimitation", params);
    }
    saveUpdateAssetLimitation(params) {
        return this.doPut("cm/saveOrUpdateAssetLimitation", params);
    }

    saveUpdateAssetTransaction(params) {
        return this.doPut("cm/saveOrUpdateAssetTransaction", params);
        // let d = $.Deferred();
        // d.resolve([]);

        // return d.promise();
    }

    deleteAssetTransaction(params) {
        //return this.doPut("cm/deleteAssetTransaction", params);
        let d = $.Deferred();
        d.resolve([]);

        return d.promise();
    }

    deleteAssetLimitation(params) {
        return this.doPut("cm/deleteAssetLimitation", params);
    }

    listFederalSupplyClassification(params) {
        return this.doPut("cm/getFederalSupplyClassification", params);
    }
    saveUpdateFederalSupplyClassification(params) {
        return this.doPut("cm/saveOrUpdateFederalSupplyClassification", params);
    }

    deleteFederalSupplyClassification(params) {
        return this.doPut("cm/deleteFederalSupplyClassification", params);
    }

    listFederalSupplyCode(params) {
        return this.doPut("cm/getFederalSupplyCode", params);
    }
    saveOrUpdateFederalSupplyCode(params) {
        return this.doPut("cm/saveOrUpdateFederalSupplyCode", params);
    }

    deleteFederalSupplyCode(params) {
        return this.doPut("cm/deleteFederalSupplyCode", params);
    }

    listIndustrialSecurityClassification(params) {
        return this.doPut("cm/getIndustrialSecurityClassification", params);
    }
    saveUpdateIndustrialSecurityClassification(params) {
        return this.doPut("cm/saveOrUpdateIndustrialSecurityClassification", params);
    }

    deleteIndustrialSecurityClassification(params) {
        return this.doPut("cm/deleteIndustrialSecurityClassification", params);
    }

    listIntervalType(params) {
        return this.doPut("cm/getIntervalType", params);
    }
    saveUpdateIntervalType(params) {
        return this.doPut("cm/saveOrUpdateIntervalType", params);
    }

    deleteIntervalType(params) {
        return this.doPut("cm/deleteIntervalType", params);
    }

    listProcedureCode(params) {
        return this.doPut("cm/getProcedureCode", params);
    }
    saveUpdateProcedureCode(params) {
        return this.doPut("cm/saveOrUpdateProcedureCode", params);
    }

    deleteProcedureCode(params) {
        return this.doPut("cm/deleteProcedureCode", params);
    }

    listRepair(params) {
        return this.doPut("cm/getRepair", params);
    }
    saveUpdateRepair(params) {
        return this.doPut("cm/saveOrUpdateRepair", params);
    }

    deleteRepair(params) {
        return this.doPut("cm/deleteRepair", params);
    }

    listStockRoom(params) {
        return this.doPut("cm/getStockRoom", params);
    }
    saveUpdateStockRoom(params) {
        return this.doPut("cm/saveOrUpdateStockRoom", params);
    }

    deleteStockRoom(params) {
        return this.doPut("cm/deleteStockRoom", params);
    }

    listStockRoomLocation(params, hideLoadPanel) {
        return this.doPut("cm/getStockRoomLocation", params, hideLoadPanel);
    }
    saveUpdateStockRoomLocation(params) {
        return this.doPut("cm/saveOrUpdateStockRoomLocation", params);
    }

    deleteStockRoomLocation(params) {
        return this.doPut("cm/deleteStockRoomLocation", params);
    }

    // DM TYPE Calling
    saveOrUpdateDmType(params) {
        return this.doPut("dm/saveOrUpdateDmType", params);
    }

    deleteDmType(params) {
        return this.doPut("dm/deleteDmType", params);
    }

    //DM Task Code
    //query
    getMDTaskCode(params) {
        return this.doPut("dm/getDMTaskCode", params);
    }
    //Update
    updateMDTaskCode(params) {
        return this.doPut("dm/updateDMTaskCode", params);
    }
    //Task code list
    getDmTaskCodeList(params) {
        return this.doPut("dm/getDmTaskCodeList", params);
    }

    //Department to Approval Relation
    updateGDepartments(params) {
        return this.doPut("gd/updateGDepartments", params);
    }

    getGDepartmentsList(params) {
        return this.doPut("gd/getGDepartmentsList", params);
    }

    getGDepartmentsQueryList(params) {
        return this.doPut("gd/getGDepartmentsQueryList", params);
    }

    deleteGDepartmentsRecord(params) {
        return this.doPut("gd/deleteGDepartmentsRecord", params);
    }

    deleteDMCatToApprovalRecord(params) {
        return this.doPut("dm/deleteDMCatToApprovalRecord", params);
    }

    deleteGDeptToApprovalRecord(params) {
        return this.doPut("gd/deleteGDeptToApprovalRecord", params);
    }

    SaveOrUpdateGTaskPlanTemplate(params) {
        return this.doPut("g/SaveOrUpdateGTaskPlanTemplate", params);
    }

    deleteGTaskPlanTemplateLower(params) {
        return this.doPut("g/deleteGTaskPlanTemplateLower", params);
    }

    loadGTask(params) {
        return this.doPut('loadGTask', params);
    }

    getDmVoidDocumentList(params) {
        return this.doPut("dm/getDmVoidDocumentList", params);
    }

    getDmNumberVoidDocumentList(params) {
        return this.doPut("dm/getDmNumberVoidDocumentList", params);
    }

    updateDmVoidDocument(params) {
        return this.doPut("dm/updateDmVoidDocument", params);
    }

    getDmTypeDocumentList(params) {
        return this.doPut("dm/getDmTypeDocumentList", params);
    }

    getCommonCalibration(params) {
        return this.doPut("cm/getCommonCalibration", params);
    }

    saveOrUpdateCommonCalibration(params) {
        return this.doPut("cm/saveOrUpdateCommonCalibration", params);
    }

    deleteCommonCalibration(params) {
        return this.doPut("cm/deleteGtCommCrit", params);
    }

    deleteSpecificCalibration(params) {
        return this.doPut("cm/deleteGtSpecificCrit", params);
    }

    getCommonCalibrationHist(params) {
        return this.doPut("cm/getCommonCalibrationHist", params);
    }

    getSpecificCalibrationHist(params) {
        return this.doPut("cm/getSpecificCalibrationHist", params);
    }

    saveOrUpdateDmTypeToApprovals(params) {
        return this.doPut("dm/saveOrUpdateDmTypeToApprovals", params);
    }

    deleteDmTypeToApprovals(params) {
        return this.doPut("dm/deleteDmTypeToApprovals", params);
    }

    getDmTypeToAprovalsList(params) {
        return this.doPut("dm/getDmTypeToAprovalsList", params);
    }

    getDmTypeHistoryList(params) {
        return this.doPut("dm/getDmTypeHistoryList", params);
    }

    saveOrUpdateDmTypeToCatRel(params) {
        return this.doPut("dm/saveOrUpdateDmTypeToCatRel", params);
    }

    deleteDmTypeToCatRel(params) {
        return this.doPut("dm/deleteDmTypeToCatRel", params);
    }

    getDmTypeToCatRelList(params) {
        return this.doPut("dm/getDmTypeToCatRelList", params);
    }
    getSpecificCalibrationList(params) {
        return this.doPut("cm/getSpecificCalibration", params);
    }
    SaveOrUpdateDefaultCalibration(params) {
        return this.doPut("cm/saveOrUpdateSpecificCalibration", params);
    }
    SaveOrUpdateSpecificCalibration(params) {
        return this.doPut("cm/saveOrUpdateSpecificCalibration", params);
    }

    getData(params) {
        return this.doPut("cm/getCommonRelation", params);
    }
    getGTTypeList(params) {
        return this.doPut('cm/getGtType', params);
    }

    gtTypeHistoryList(params) {
        return this.doPut('cm/getGtTypeHist', params);
    }
    saveOrUpdateDmDocument(params) {
        return this.doPut("dm/saveOrUpdateDmDocument", params);
    }
    checkInCheckOutDmDocument(params) {
        return this.doPut("dm/checkInCheckOutDmDocument", params);
    }

    getToolTypeToStockRoom(params) {
        return this.doPut("gt/toolTypeStockRoomRel", params);
    }
    getGtMenuItemAccess(params) {
        return this.doPut("getGtMenuItemAccess", params);
    }
    getGtPwadmin(params) {
        return this.doPut("gt/getGtPwadmin", params);
    }
    listGTMaster(params) {
        return this.doPut("gt/getGtMaster", params);
    }
    getGTMasterRecord(params) {
        return this.doPut("gt/getGtMasterRecord", params);
    }
    queryGtMaster(params) {
        return this.doPut("gt/queryGtMaster", params);
    }
    queryGtProcessList(params) {
        return this.doPut("gt/queryGtProcess", params);
    }
    queryGtAssetTrans(params) {
        return this.doPut("gt/queryAssetTrans", params);
    }
    getgtMasterRevisiomHistory(params) {
        return this.doPut("gt/getGtMasterHist", params);
    }
    deleteReactiveGtMaster(params) {
        return this.doPut("gt/deleteReactiveGtMaster", params);
    }
    getgtMasterToolUsage(params) {
        return this.doPut("gt/getGtMasterUsage", params);
    }
    getgtMasterPreventiveMaintenance(params) {
        return this.doPut("gt/getGtPreventMaintenance", params);
    }
    getgtMasterStnToolRelation(params) {
        return this.doPut("gt/getGtStdUsed", params);
    }
    getgtMasterTestStation(params) {
        return this.doPut("gt/getGtTstStation", params);
    }
    getgtProcessData(params) {
        return this.doPut("gt/gtProcessData", params);
    }

    getCalRecord(params) {
        return this.doPut("gt/getCalRecord", params);
    }

    listTransactionOut(params) {
        return this.doPut("cm/getOutTransactions", params);
    }
    getgtTransSupplierData(params) {
        return this.doPut("cm/getGtCustTransList", params);
    }
    listAssetRepair(params) {
        return this.doPut("gt/getToolRepair", params);
    }
    TransactionInListData(params) {
        return this.doPut("cm/getInTransactions", params);
    }
    saveUpdateAssetRepair(params) {
        return this.doPut("gt/saveOrUpdateToolRepair", params);
    }
    listAssetInventory(params) {
        return this.doPut("gt/getInventory", params);
    }
    saveUpdateAssetinventory(params) {
        return this.doPut("gt/saveOrUpdateInventory", params);
    }
    listAssetTransaction(params) {
        return this.doPut("cm/getGtCustTransList", params);
    }
    SaveOrUpdateIssuetoUpdate(params) {
        return this.doPut("cm/saveOrUpdateInTransactions", params);
    }
    listissuetoUpdate(params) {
        return this.doPut("cm/getInTransactions", params);
    }
    getGtEscalationResultList(params) {
        return this.doPut("gt/getGtListForEsc", params);
    }
    saveGtEscalationData(params) {
        return this.doPut("gt/saveGtEscalationData", params);
    }

    getAssetFamilyList(params) {
        return this.doPut('cm/getToolFamilyList', params);
    }

    deleteOrReactivateAssetFamilyRecord(params) {
        return this.doPut('cm/deleteGtToolFamily', params);
    }

    saveOrUpdateAssetFamily(params) {
        return this.doPut('cm/updateSaveToolFamily', params);
    }

    getToolFamilyList(params) {
        return this.doPut('gt/getToolFamilyList', params);
    }
    getAssetNumberList(params) {
        return this.doPut('gt/getGtMaster', params);
    }
    getGtType(params) {
        return this.doPut('gt/getGtType', params);
    }

    getGtPreviewCrit(params) {
        return this.doPut('gt/getGtPreviewCrit', params);
    }

    saveAndUpdateGtTstStation(params) {
        return this.doPut('gt/saveAndUpdateGtTstStation', params);
    }

    getTestStationAuditTrail(params) {
        return this.doPut('gt/getTestStationAuditTrail', params);
    }

    saveAndUpdareGtStdUsed(params) {
        return this.doPut('gt/saveAndUpdareGtStdUsed', params);
    }

    getAssetToStockRoomLocationRelList(params) {
        return this.doPut('gt/getGtRoomLocationRelList', params);
    }

    saveUpdateDeleteGtRoomLocationRel(params) {
        return this.doPut('gt/saveUpdateDeleteGtRoomLocationRel', params);
    }

    saveUpdateGtProcess(params) {
        return this.doPut('gt/saveUpdateGtProcess', params);
    }

    reverseCalibrationRecord(params) {
        return this.doPut("gt/reverseCalibrationRecord", params);
    }

    gtSaveTool(params) {
        return this.doPut('GTInspection/saveTool', params, true);
    }

    massUpdateGtMaster(params) {
        return this.doPut("massUpdateGtMaster", params);
    }

    getDmDocumentHistoryList(params) {
        return this.doPut("dm/getDmDocumentHistoryList", params);
    }

    saveOrUpdateDmChildDocument(params) {
        return this.doPut("dm/saveOrUpdateDmChildDocument", params);
    }

    deleteDmChildDocument(params) {
        return this.doPut("dm/deleteDmChildDocument", params);
    }

    getDmChildDocumentList(params) {
        return this.doPut("dm/getDmChildDocumentList", params);
    }

    documentLoadProcessedChildDocuments(params) {
        return this.doPut("dm/documentLoadProcessedChildDocuments", params);
    }

    documentProcessToNextStatus(params) {
        return this.doPut("dm/documentProcessToNextStatus", params);
    }

    getDmAppr(params) {
        return this.doPut("dm/getDmAppr", params);
    }

    saveOrUpdateDmAppr(params) {
        return this.doPut("dm/saveOrUpdateDmAppr", params);
    }

    saveOrUpdateDmNotifications(params) {
        return this.doPut("dm/saveOrUpdateDmNotifications", params);
    }

    getDmDocumentReleasedList(params) {
        return this.doPut("dm/getDmDocumentReleasedList", params);
    }

    getDmDocumentActionList(params) {
        return this.doPut("dm/getDmDocumentActionList", params);
    }

    getdmAssociateRelList(params) {
        return this.doPut("dm/getGDmVendorRelList", params);
    }
    getdmAssocPartNumist(params) {
        return this.doPut("dm/getGDmItemMasterRelList", params);
    }
    updateSavedmAssociateRecord(params) {
        return this.doPut("dm/saveOrUpdateGDmVendorRel", params);
    }
    updateSavedmAssocPartNumberRecord(params) {
        return this.doPut("dm/saveOrUpdateGDmItemMasterRel", params);
    }
    updateSaveAssoCustRecord(params) {
        return this.doPut("dm/saveOrUpdateGDmCustomerRel", params);
    }
    getAssoCustList(params) {
        return this.doPut("dm/getGDmCustomerRelList", params);
    }
    deleteAssociateSuplRecord(params) {
        return this.doPut('dm/deleteGDmVendorRel', params);
    }
    deleteAssociatePartNumRecord(params) {
        return this.doPut('dm/deleteGDmItemMasterRel', params);
    }
    saveUpdateGTMaster(params) {
        return this.doPut('gt/saveOrUpdateGtmaster', params);
    }
    deleteAssoCustRecord(params) {
        return this.doPut('dm/deleteGDmCustomerRel', params);
    }

    getRiPriorityList(params) {
        return this.doPut("ri/getRiPriorityList", params);
    }

    saveOrUpdateRiPriority(params) {
        return this.doPut("ri/updateSaveRiPriority", params);
    }

    updateRiRecordsPriority(params) {
        return this.doPut("ri/updateRiRecordsPriority", params);
    }

    deleteRiPriority(params) {
        return this.doPut("ri/deleteRiPriority", params);
    }

    getTraceableBOMUpperList(params) {
        return this.doPut('tc/getTraceableBOMUpperList', params);
    }

    getTraceableBOMAuditList(params) {
        return this.doPut('tc/getTraceableBOMAuditList', params);
    }

    getTraceableBOM(params) {
        return this.doPut('tc/getTraceableBOM', params);
    }

    updateTraceableBOM(params) {
        return this.doPut('tc/updateTraceableBOM', params);
    }

    getSystemProperties(qryParms) {
        return this.doPut('authorize', qryParms);
    }

    listSpcSetups(params) {
        return this.doPut('spc/listSpcSetups', params);
    }

    getSpcSetup(params) {
        return this.doPut('spc/getSpcSetup', params);
    }

    saveSpcSetup(params) {
        return this.doPut('spc/saveSpcSetup', params);
    }

    listSpcMachines(params) {
        return this.doPut('spc/listSpcMachines', params);
    }

    saveOrUpdateSpcMachine(params) {
        return this.doPut('spc/updateSaveSpcMachine', params);
    }

    deleteOrReactivateSpcMachine(params) {
        return this.doPut('spc/deleteOrReactivateSpcMachine', params);
    }

    saveOrUpdateSpcSession(params) {
        return this.doPut('spc/updateSaveSession', params);
    }

    registerSpcNumResult(params) {
        return this.doPut('spc/registerNumResult', params);
    }

    registerSpcNumResults(params) {
        return this.doPut('spc/registerNumResults', params);
    }

    getRiInspectAuxData(params) {
        return this.doPut("ri/getRiInspectAuxData", params);
    }

    skipRiInspect(params) {
        return this.doPut("ri/skipRiInspect", params);
    }

    getCommonCriteriaListForRiProcess(params) {
        return this.doPut("ri/commonCriteriaList", params);
    }

    riAddBlankCriteria(params) {
        return this.doPut("ri/addBlankCritToInspect", params);
    }

    riAddCritToInspection(params) {
        return this.doPut("ri/addCritToInspection", params);
    }

    riSaveToolUsage(params) {
        return this.doPut("ri/saveToolUsage", params);
    }

    riDeleteToolUsage(params) {
        return this.doPut("ri/deleteToolUsage", params);
    }

    riSaveRiCriteriaList(params) {
        return this.doPut("ri/saveRiCriteriaList", params);
    }

    riDeleteCriteria(params) {
        return this.doPut("ri/deleteCriteria", params);
    }

    modifyBlankCriteria(params) {
        return this.doPut("ri/modifyBlankCrit", params);
    }

    riGetRiFirstArticle(params) {
        return this.doPut("ri/getRiFirstArticle", params);
    }

    riSaveRiFirstArticle(params) {
        return this.doPut("ri/saveRiFirstArticle", params);
    }

    splitRiTransact(params) {
        return this.doPut("ri/splitRiTransact", params);
    }

    uploadRiCriteria(params) {
        return this.doPut("ri/uploadRiCriteria", params);
    }

    uploadRiCriteriaResults(params) {
        return this.doPut("ri/uploadRiCriteriaResults", params);
    }

    listSpcCriteria(params) {
        return this.doPut('spc/listCriteria', params);
    }

    listSpcSubgroups(params) {
        return this.doPut('spc/listSubgroups', params);
    }

    listSpcPoints(params) {
        return this.doPut('spc/listPoints', params);
    }

    riSpecificCriteriaQuery(params) {
        return this.doPut('ri/specificCriteriaQuery', params);
    }

    riGetRiNcHistory(params) {
        return this.doPut('ri/getRiNcHistory', params);
    }

    saveRiResult(params) {
        return this.doPut('ri/saveRiResult', params);
    }

    riRecordsinRange(params) {
        return this.doPut('ri/queryRecordsInRange', params);
    }

    getRiMaster(params) {
        return this.doPut('ri/getRiMaster', params);
    }

    saveRiMaster(params) {
        return this.doPut('ri/saveRiMaster', params);
    }

    getTmJobTypeList(params) {
        return this.doPut('cm/getJobTypeList', params);
    }

    saveUpdateTmJobCode(params) {
        return this.doPut('cm/updateSaveJobType', params);
    }

    getTmPersonnelClassList(params) {
        return this.doPut('cm/getPersonnelClassList', params);
    }

    saveUpdateTmPersonnelClass(params) {
        return this.doPut('cm/updateSavePersonnelClass', params);
    }

    getTmPersonnelTypeList(params) {
        return this.doPut('cm/getPersonnelTypeList', params);
    }

    saveUpdateTmPersonnelType(params) {
        return this.doPut('cm/updateSavePersonnelType', params);
    }

    getTmSkillClassificationList(params) {
        return this.doPut('cm/getSkillClassificationList', params);
    }

    saveUpdateTmSkillClassification(params) {
        return this.doPut('cm/updateSaveSkillClassification', params);
    }

    getTmTrainingMethodList(params) {
        return this.doPut('cm/getTrainingMethodList', params);
    }

    saveUpdateTmTrainingMethod(params) {
        return this.doPut('cm/updateSaveTrainingMethod', params);
    }

    getTmSurveyFollowUpFreqList(params) {
        return this.doPut('cm/getSurveyFollowUpList', params);
    }

    saveUpdateTmSurveyFollowUpFreq(params) {
        return this.doPut('cm/updateSaveSurveyFollowUp', params);
    }

    getTmRoomSetupList(params) {
        return this.doPut('cm/getRoomSetupList', params);
    }

    saveUpdateTmRoomSetup(params) {
        return this.doPut('cm/updateSaveRoomSetup', params);
    }

    getTmTrainingTypeList(params) {
        return this.doPut('cm/getTrainingTypeList', params);
    }

    saveUpdateTmTrainingType(params) {
        return this.doPut('cm/updateSaveTrainingType', params);
    }

    riGetPurchasingDetail(params) {
        return this.doPut('ri/getPurchasingDetail', params);
    }

    getTmParametersList(params) {
        return this.doPut('cm/tmParametersList', params);
    }

    getTmParameters(params) {
        return this.doPut('tm/tmParameters', params);
    }

    updateTmSetup(params) {
        return this.doPut('cm/updateTmSetup', params);
    }

    riReverseRiRecord(params) {
        return this.doPut('ri/reverseRiRecord', params);
    }

    getRiDefaultCriteria(params) {
        return this.doPut('ri/getDefaultCriteria', params);
    }

    updateRiDefaultCriteriaRecord(params) {
        return this.doPut('ri/updateRiDefaultCriteria', params);
    }

    getRiFaiTransact(params) {
        return this.doPut('ri/getRiFaiTransact', params);
    }

    riFaiSaveUpdate(params) {
        return this.doPut('ri/riFaiSaveUpdate', params);
    }

    deleteRiFAI(params) {
        return this.doPut('ri/deleteRiFAI', params);
    }
    riAddCriteriaRow(params) {
        return this.doPut('ri/addCriteriaRow', params);
    }

    riAddRemainingCriteriaRows(params) {
        return this.doPut('ri/addRemainingCriteriaRows', params);
    }

    riDeleteCriteriaRow(params) {
        return this.doPut('ri/deleteCriteriaRow', params);
    }

    getManufacturer(params, hideLoadPanel = false) {
        return this.doPut('cm/getManufacturer', params, hideLoadPanel);
    }

    getManufacturerListForCodeMaintenance(params) {
        return this.doPut('cm/getManufacturerList', params);
    }

    saveOrUpdateManufacturer(params) {
        return this.doPut('cm/updateSaveManufacturer', params);
    }

    getProjectListForCodeMaintenance(params) {
        return this.doPut('find/contract', params);
    }

    saveOrUpdateProject(params) {
        return this.doPut('cm/updateSaveProject', params);
    }

    getInspectionLevelListForCodeMaintenance(params) {
        return this.doPut('cm/getInspectionLevelList', params);
    }

    saveOrUpdateInspectionLevel(params) {
        return this.doPut('cm/updateSaveInspectionLevel', params);
    }

    getIpDefaultCriteria(params) {
        return this.doPut('ip/getDefaultCriteria', params);
    }

    getIpCommCritDescriptionListsData(params) {
        return this.doPut("ip/getCommonCritDetailDropDownInfo", params);
    }

    updateIpDefaultCriteriaRecord(params) {
        return this.doPut('ip/updateIpDefaultCriteria', params);
    }

    reverseInspectionRecord(params) {
        return this.doPut("ip/reverseInspectionRecord", params);
    }

    getCaListForEsca(params) {
        return this.doPut('caGeneral/getCaListForEsca', params);
    }

    saveCaEscalationData(params) {
        return this.doPut('caGeneral/saveCaEscalationData', params);
    }

    getCaTaskPlanTemplateNameData(params, hideLoadPanel) {
        return this.doPut('caGeneral/getCaTaskPlanTemplateNameData', params, hideLoadPanel);
    }

    getCaTemplateNameList(params) {
        return this.doPut('caGeneral/getTemplateNameList', params);
    }

    saveCaTaskPlanCaCodeTemplate(params) {
        return this.doPut('caGeneral/saveCaTaskPlanCaCodeTemplate', params);
    }

    deleteCaCodeTemplateData(params) {
        return this.doPut('caGeneral/deleteCaCodeTemplateData', params);
    }

    saveCaTaskPlanUpperData(params) {
        return this.doPut('caGeneral/saveTaskPlanUpperData', params);
    }

    deleteCaTaskPlanUpperData(params) {
        return this.doPut('caGeneral/deleteTaskPlanUpperData', params);
    }

    updateSaveRiTransact(params) {
        return this.doPut('ri/updateSaveRiTransact', params);
    }

    saveRiComment(params) {
        return this.doPut('ri/saveRiComment', params);
    }

    saveRiTransactListFromNC(params) {
        return this.doPut('ri/saveRiTransactListFromNC', params);
    }

    getSampleMethodListForCodeMaintenance(params) {
        return this.doPut('cm/getSampleMethodList', params);
    }

    getFullSampleMethodListForCodeMaintenance(params) {
        return this.doPut('cm/getFullSampleMethodList', params);
    }

    getSampleAdjustList(params) {
        return this.doPut('cm/getSampleAdjustList', params);
    }

    getSampleAdjustSetup(params) {
        return this.doPut('cm/getSampleAdjustSetup', params);
    }

    saveSampleAdjustDetail(params) {
        return this.doPut('cm/saveSampleAdjustDetail', params);
    }

    deleteSampleAdjustDetail(params) {
        return this.doPut('cm/deleteSampleAdjustDetail', params);
    }

    saveOrUpdateSampleMethod(params) {
        return this.doPut('cm/updateSaveSampleMethod', params);
    }

    getEnvironmentListForCodeMaintenance(params) {
        return this.doPut('cm/getEnvironmentList', params);
    }

    saveOrUpdateEnvironment(params) {
        return this.doPut('cm/updateSaveEnvironment', params);
    }

    getEventLocationListForCodeMaintenance(params) {
        return this.doPut('cm/getEventLocationList', params);
    }

    saveOrUpdateEventLocation(params) {
        return this.doPut('cm/updateSaveEventLocation', params);
    }

    getManufacturerSiteListForCodeMaintenance(params) {
        return this.doPut('cm/getManufacturerSiteList', params);
    }

    saveOrUpdateManufacturerSite(params) {
        return this.doPut('cm/updateSaveManufacturerSite', params);
    }

    getRiClauseToCommonCritRelList(params) {
        return this.doPut('ri/getRiClauseToCommonCritRelList', params);
    }

    riClauseToCommonCritSaveOrUpdate(params) {
        return this.doPut('ri/riClauseToCommonCritSaveOrUpdate', params);
    }

    getRiPartGrpToCommonCritRelList(params) {
        return this.doPut('ri/getRiPartGrpToCommonCritRelList', params);
    }

    riPartGrpToCommonCritSaveOrUpdate(params) {
        return this.doPut('ri/riPartGrpToCommonCritSaveOrUpdate', params);
    }

    getRiCommodityToCommonCritRelList(params) {
        return this.doPut('ri/getRiCommodityToCommonCritRelList', params);
    }

    riCommodityToCommonCritSaveOrUpdate(params) {
        return this.doPut('ri/riCommodityToCommonCritSaveOrUpdate', params);
    }

    getCaCategoryListByQuery(params) {
        return this.doPut('ca/getCaCategoryListByQuery', params);
    }

    saveCaCategoryData(params) {
        return this.doPut('ca/updateCaCategory', params);
    }
    updateSaveSrReceiver(params) {
        return this.doPut('sr/updateSaveSrReceiver', params);
    }

    getInspToLotQtyList(params) {
        return this.doPut('cm/getInspToLotQtyList', params);
    }

    inspToLotQtySaveOrUpdate(params) {
        return this.doPut('cm/InspToLotQtySaveOrUpdate', params);
    }

    getCaHumanFactoryCategoryListByQuery(params) {
        return this.doPut('ca/getCaHumanFactoryCategoryListByQuery', params);
    }

    saveCaHumanFactoryCategoryData(params) {
        return this.doPut('ca/updateCaHumanFactoryCategory', params);
    }

    getRiskAssessmentLevelListByQuery(params) {
        return this.doPut('ca/getRiskAssessmentLevelListByQuery', params);
    }

    saveRiskAssessmentLevelData(params) {
        return this.doPut('ca/updateRiskAssessmentLevel', params);
    }

    getChLetterTypeList(params) {
        return this.doPut('ch/getChLetterTypeList', params);
    }

    checkChIdentification(params) {
        return this.doPut('ch/checkIdentification', params);
    }

    updateSaveChLetterType(params) {
        return this.doPut('ch/updateSaveChLetterType', params);
    }

    getChPersonList(params) {
        return this.doPut('ch/getPersonList', params);
    }

    getChApprovalGroupList(params) {
        return this.doPut('ch/getApprovalGroupList', params);
    }

    chGetVoidComplaintList(params) {
        return this.doPut('ch/getVoidComplaintList', params);
    }

    chVoidChIdentificationStatus(params) {
        return this.doPut('ch/voidChIdentificationStatus', params);
    }

    queryIpList(params) {
        return this.doPut('ip/queryIPInspectList', params);
    }

    getClassSchedulingList(params) {
        return this.doPut('tm/getTmClassSchedulingList', params);
    }

    queryClassSchedule(params) {
        return this.doPut('tm/queryClassSchedule', params);
    }

    saveOrUpdateReceivingInspectionModule(params) {
        return this.doPut('savereceivinginspectionmoduledata', params);
    }

    findFormGetComplaintList(params) {
        return this.doPut('find/getComplaintList', params);
    }

    //TM Escalation
    getTmEscalationList(params) {
        return this.doPut('tm/getTmEscalationList', params);
    }

    updateTmEscalation(params) {
        return this.doPut('tm/updateTmEscalation', params);
    }

    // tm
    getTmSkillLevelQueryResult(params) {
        return this.doPut('tm/getTmSkillLevelQueryResult', params);
    }

    getSkillTrainingGridData(params) {
        return this.doPut('tm/getSkillTrainingGridData', params);
    }

    saveUpdateDeleteSkillLevelRecord(params) {
        return this.doPut('tm/saveUpdateDeleteTmSkillLevel', params);
    }

    getSkillLevelHistoryList(params) {
        return this.doPut('tm/getSkillLevelHistoryList', params);
    }

    getPersonnelToSkillRelQueryResult(params) {
        return this.doPut('tm/getPersonnelToSkillRelQueryResult', params);
    }

    queryPersonnelToSkillRel(params) {
        return this.doPut('tm/queryPersonnelToSkillRel', params);
    }

    getSkillLevelListByPersonnel(params) {
        return this.doPut('tm/getSkillLevelListByPersonnel', params);
    }

    saveUpdateDeletePersonnelToSkillRel(params) {
        return this.doPut('tm/saveUpdateDeletePersonnelToSkillRel', params);
    }

    getSkillToEmpTestList(params) {
        return this.doPut('tm/getSkillToEmpTestList', params);
    }

    getTmPwadmin(params) {
        return this.doPut('tm/tmPwadmin', params);
    }

    getTmEmptToSkillHistoryList(params) {
        return this.doPut('tm/tmEmptToSkillHistoryList', params);
    }

    saveOrUpdateCorrectiveActionModule(params) {
        return this.doPut('savecorrectiveactionmoduledata', params);
    }

    getTmJobCodeList(params) {
        return this.doPut('tm/getTmJobCodeList', params);
    }

    getTmJobCodeToSkillRelationList(params) {
        return this.doPut('tm/getTmJobCodeToSkillRelationList', params);
    }

    updateSaveTmJobCodeToSkillRelation(params) {
        return this.doPut('tm/updateSaveTmJobCodeToSkillRelation', params);
    }

    saveOrUpdateComplaintHandlingModule(params) {
        return this.doPut('savecomplainthandlingmoduledata', params);
    }

    saveOrUpdateAuditManagementModule(params) {
        return this.doPut('saveauditmanagementmoduledata', params);
    }

    saveUpdateClassScheduling(params) {
        return this.doPut('tm/saveOrUpdateClassScheduling', params);
    }

    getPersonnelMasterList(params) {
        return this.doPut('tm/getTmPersonnelMasterQueryList', params);
    }

    queryPersonnelMaster(params) {
        return this.doPut('tm/queryPersonnelMaster', params);
    }

    queryTmCourseTemplate(params) {
        return this.doPut('tm/queryCourseTemplate', params);
    }

    saveUpdateTmCourseTemplate(params) {
        return this.doPut('tm/saveUpdateTmCourseTemplate', params);
    }

    getTmCourseTemplateList(params) {
        return this.doPut('find/getTmCourseTemplateList', params);
    }

    saveOrUpdateDocumentManagementModule(params) {
        return this.doPut('savedocumentmanagementmoduledata', params);
    }

    saveOrUpdateTrainingManagementModule(params) {
        return this.doPut('savetrainingmanagementmoduledata', params);
    }

    saveOrUpdateInProcessInspectionModule(params) {
        return this.doPut('saveinprocessinspectionmoduledata', params);
    }

    saveOrUpdatePersonnelJobCode(params) {
        return this.doPut('tm/saveOrUpdatePersonnelJobCode', params);
    }

    saveOrUpdatePersonnelMaster(params) {
        return this.doPut('tm/saveOrUpdatePersonnelMaster', params);
    }

    saveOrUpdateSupplierRatingModule(params) {
        return this.doPut('savesupplierratingmoduledata', params);
    }

    saveOrUpdateSerialNumberModule(params) {
        return this.doPut('saveserialnumbermoduledata', params);
    }

    saveOrUpdateStatisticalProcessControlModule(params) {
        return this.doPut('savestatisticalprocesscontrolmoduledata', params);
    }

    getCaVoidList(params) {
        return this.doPut('ca/getCaVoidData', params);
    }

    voidCorrectiveAction(params) {
        return this.doPut('ca/voidCorrectiveAction', params);
    }

    getMenuGtAccessList(params) {
        return this.doPut('getmenugtaccesslist', params);
    }

    saveOrUpdateGageAndToolModule(params) {
        return this.doPut('savegageandtoolmoduledata', params);
    }

    getGTransactLog(params) {
        return this.doPut('cm/getGTransactLog', params);
    }

    saveOrUpdateShopFloorExecutionModule(params) {
        return this.doPut('saveshopfloorexecutionmoduledata', params);
    }

    reverseCa(params) {
        return this.doPut('ca/reverse', params);
    }

    findDmNumberList(params) {
        return this.doPut('find/getDmNumberList', params);
    }

    findDmTypeList(params) {
        return this.doPut('find/getDmTypeList', params);
    }

    getDmEscalationList(params) {
        return this.doPut('dm/getDmEscalationList', params);
    }

    updateDmEscalationRecord(params) {
        return this.doPut('dm/updateDmEscalationRecord', params);
    }

    cloneDataExport(params) {
        return this.doPut('cm/cloneDataExport', params, true);
    }

    cloneDataImport(params) {
        return this.doPut('cm/cloneDataImport', params, true);
    }

    checkRepairOrderClose(params) {
        return this.doPut('cm/checkRepairOrderClose', params);
    }

    getGDepartmentToApprovalList(params) {
        return this.doPut('gd/getGDepartmentToApprovalList', params);
    }

    updateGDepartmentToApprovalList(params) {
        return this.doPut('gd/updateGDepartmentToApprovalList', params);
    }

    getInterFaceProfile(params) {
        return this.doPut('interface/getProfiles', params);
    }

    saveInterFaceProfile(params) {
        return this.doPut('interface/saveProfile', params);
    }

    deleteInterFaceProfile(params) {
        return this.doPut('interface/deleteProfile', params);
    }

    validatePersonnelId(params) {
        return this.doPut('validate/personnelId', params);
    }

    findPersonnelIdList(params) {
        return this.doPut('find/getPersonnelIdList', params);
    }

    getDMCatToApprovalList(params) {
        return this.doPut('dm/getDMCatToApprovalList', params);
    }
    updateDMCatToApproval(params) {
        return this.doPut('dm/updateDMCatToApproval', params);
    }

    fetchDmVoidDocumentList(params) {
        return this.doPut('dm/fetchDmVoidDocumentList', params);
    }

    voidDocument(params) {
        return this.doPut('dm/voidDocument', params);
    }

    getDmRecord(params) {
        return this.doPut('dm/get', params);
    }

    getGTaskPlanTemplateUpperList(params) {
        return this.doPut('g/getGTaskPlanTemplateUpperList', params);
    }

    getGTaskPlanTemplateLowerList(params) {
        return this.doPut('g/getGTaskPlanTemplateLowerList', params);
    }

    saveOrUpdateGTaskPlanTemplateUpper(params) {
        return this.doPut('g/saveOrUpdateGTaskPlanTemplateUpper', params);
    }

    saveOrUpdateOrDeleteGTaskPlanTemplateLowerList(params) {
        return this.doPut('g/saveOrUpdateOrDeleteGTaskPlanTemplateLowerList', params);
    }

    getMrpTypes() {
        return this.doPut('interface/getMrpTypes');
    }

    geMrpVersions(params) {
        return this.doPut('interface/getMrpVersions', params);
    }

    testDbConnection(params) {
        return this.doPut('interface/testDbConnection', params);
    }

    testRestConnection(params) {
        return this.doPut('interface/testRestConnection', params);
    }

    testD365RestConnection(params) {
        return this.doPut('interface/testD365RestConnection', params);
    }

    testDeltekRestConnection(params) {
        return this.doPut('interface/testDeltekRestConnection', params);
    }

    testSoapMethod(params) {
        return this.doPut('interface/testSoapMethod', params);
    }

    fetchSoapMethodXml() {
        return this.doPut('interface/fetchSoapMethodXml');
    }

    getAgentServers() {
        return this.doPut('interface/getAgentServers');
    }

    getAgentsInfo(params) {
        return this.doPut('interface/getAgentsInfo', params);
    }

    getAgentLog(params) {
        return this.doPut('interface/getAgentLog', params, true);
    }

    getSendCompleteInspectionEnabled(params) {
        return this.doPut('interface/getSendCompleteInspectionEnabled', params);
    }

    getMassDocReassignmentQueryList(params) {
        return this.doPut('getMassDocsReassignmentQueryResult', params);
    }

    updateMassRecReassignment(params) {
        return this.doPut('updateMassDocReassignment', params);
    }

    getSkillLevelListByPersonnelAndLoginId(params) {
        return this.doPut('tm/getSkillLevelListByPersonnelAndLoginId', params);
    }

    updatePersonnelToSkillRealtionByPrompt(params) {
        return this.doPut('tm/updatePersonnelToSkillFromWhenChangingLoginId', params);
    }

    getTmPmHistoryList(params) {
        return this.doPut("tm/getTmPersonnelMasterHistory", params);
    }

    validateDocumentAttachment(params) {
        return this.doPut('dm/validateFiles', params);
    }

    createIndependentTcRecord(params) {
        return this.doPut('tc/standaloneCreate', params);
    }

    deleteTcRecord(params) {
        return this.doPut('tc/deleteRecord', params);
    }

    dmObsoloteProcess(params) {
        return this.doPut('dm/dmObsoloteProcess', params);
    }

    getViewDpmResultsQueryResult(params) {
        return this.doPut('sn/viewDpmResultsQuery', params);
    }

    getInspectionRecordsList(params) {
        return this.doPut('sn/getIpRecordsByDpmSn', params);
    }

    getGTaskPlanTemplates(params) {
        return this.doPut("g/getGTaskPlanTemplates", params);
    }

    // SN Setup
    getSnParamsHistList() {
        return this.doPut('sn/snParamsHistList');
    }

    updateSnSetup(params) {
        return this.doPut('sn/updateSnSetup', params);
    }

    // SN Process Report Type Start
    getSnProcReportTypeList() {
        return this.doPut('sn/getSnProcReportTypeList');
    }

    saveUpdateDelSnProcRptType(params) {
        return this.doPut('sn/saveUpdateDelSnProcRptType', params);
    }

    // SN Process Report Type End

    getAuditListFindForm(params) {
        return this.doPut('find/getAuditListForFindForm', params);
    }

    getTransactionInFromSupplierList(params) {
        return this.doPut('gt/getTransactionInFromSupplierList', params);
    }

    getTransactionInFromTransferList(params) {
        return this.doPut('gt/getTransactionInFromTransferList', params);
    }

    getTransactionInByEmployeeList(params) {
        return this.doPut('gt/getTransactionInByEmployeeList', params);
    }

    getTransactionInFromCustomerList(params) {
        return this.doPut('gt/getTransactionInFromCustomerList', params);
    }

    saveGtTransactionInFromSupplier(params) {
        return this.doPut('gt/saveGtTransactionInFromSupplier', params);
    }

    saveGtTransactionInFromCustomer(params) {
        return this.doPut('gt/saveGtTransactionInFromCustomer', params);
    }

    checkInTransactionInByEmployee(params) {
        return this.doPut('gt/checkInTransactionInByEmployee', params);
    }

    saveGtTransactionInTransferIn(params) {
        return this.doPut('gt/saveGtTransactionInTransferIn', params);
    }

    findAssetNumberList(params) {
        return this.doPut('find/getAssetNumberList', params);
    }

    validateAssetNumberWithStatus(params) {
        return this.doPut('tools/validateToolNumberWithStatus', params);
    }

    getAssetStatusList(params) {
        return this.doPut('gt/getAssetStatusList', params);
    }

    // Trace Element Status Start
    getTraceElementStatusQueryResult(params) {
        return this.doPut('sn/getTraceElementStatusQueryResult', params);
    }

    updateDelTraceElementStatus(params) {
        return this.doPut('sn/updateDelTraceElementStatus', params);
    }

    getTraceElementStatusHistory(params) {
        return this.doPut('sn/getTraceElementStatusHistory', params);
    }

    // Trace Element Status End

    // Internal Cust/Serial Num rel Start
    getInternalCustSerialNumRelQueryResultList(params) {
        return this.doPut('sn/getInternalCustSerialNumRelQueryResultList', params);
    }

    updateInternalCustSerialNumRel(params) {
        return this.doPut('sn/updateInternalCustSerialNumRel', params);
    }

    getGSerialAssignHistList(params) {
        return this.doPut('sn/getGSerialAssignHistList', params);
    }

    // Internal Cust/Serial Num rel End

    // Trace Elem Transactions Start
    getTraceElemTransactionsQueryResult(params) {
        return this.doPut('sn/getTraceElemTransactionsQueryResult', params);
    }

    getTraceElementTransactionsAuditTrail(params) {
        return this.doPut('sn/getTraceElementTransactionsAuditTrail', params);
    }

    updateDelTraceElemTransactions(params) {
        return this.doPut('sn/updateDelTraceElemTransactions', params);
    }

    getSnSpecInstructionsForSnTransHist(params) {
        return this.doPut('sn/getSnSpecInstructionsForSnTransHist', params);
    }

    // Trace Elem Transactions End

    // SN Assignments Start
    getSerialNumberAssignmentsQueryResult(params) {
        return this.doPut('sn/getSerialNumberAssignmentsQueryResult', params);
    }

    // getTraceElementTransactionsAuditTrail(params){
    //     return this.doPut('sn/getTraceElementTransactionsAuditTrail', params);
    // }

    // updateInternalCustSerialNumRel(params){
    //     return this.doPut('sn/updateInternalCustSerialNumRel', params);
    // }

    modifyKeyDataSnAssignment(params) {
        return this.doPut('sn/modifyKeyDataSnAssignment', params);
    }

    // SN Assignments End

    saveOrUpdateRecordToolUsages(params) {
        return this.doPut('gt/saveOrUpdateRecordToolUsages', params);
    }

    documentReverse(params) {
        return this.doPut('dm/documentReverse', params);
    }

    reassignDmDocument(params) {
        return this.doPut('dm/reassignDmDocument', params);
    }

    updateSaveSfeSpcDataEntry(params) {
        return this.doPut('dataCapture/updateSaveSfeSpcDataEntry', params);
    }

    getDocumentSubscriptionRel(params) {
        return this.doPut('dm/getDocumentSubscriptionRel', params);
    }

    updateDmSubscription(params) {
        return this.doPut('dm/updateDmSubscription', params);
    }

    getDmProcessReportList(params) {
        return this.doPut('dm/getDmProcessReportList', params);
    }

    getDmProcessHeaderList(params) {
        return this.doPut('dm/getDmProcessHeaderList', params);
    }

    deleteDmHeaderPage(params) {
        return this.doPut('dm/deleteDmProcessReport', params);
    }

    saveUpdateDmHeaderPage(params) {
        return this.doPut('dm/saveOrUpdateDmProcessReport', params);
    }

    getGtToolUse(params) {
        return this.doPut('gt/getGtToolUse', params);
    }

    saveGtIssuedToUpdate(params) {
        return this.doPut('gt/saveGtIssuedToUpdate', params);
    }

    updateSecondaryDmDocument(params) {
        return this.doPut('dm/updateSecondaryDmDocument', params);
    }

    getSnTransactionsList(params) {
        return this.doPut('sn/getSnTransactionsList', params);
    }

    getMaintenanceDetailsHistoryList(params) {
        return this.doPut('gt/getMaintenanceDetails', params);
    }

    saveOrUpdateGtIntervalResult(params) {
        return this.doPut('gt/saveOrUpdateMaintenanceDetails', params);
    }

    lockDocument(params) {
        return this.doPut('dm/lock', params, true);
    }

    unlockDocument(params, cleanup) {
        if (cleanup) {
            return this.doSyncPut('dm/unlockLogout', params);
        } else {
            return this.doPut('dm/unlock', params);
        }
    }

    saveMultipleDmDocuments(params) {
        return this.doPut('dm/createMultipleDmDocuments', params);
    }

    saveOrUpdateGTType(params) {
        return this.doPut('cm/updateSaveGtType', params);
    }

    deleteGtType(params) {
        return this.doPut('cm/deleteGtTypeRecord', params);
    }

    getGageRrQueryResult(params) {
        return this.doPut('gt/getGageRrAnalysisQueryResult', params);
    }

    getGageRrDetailsResults(params) {
        return this.doPut('gt/getGageRrDetailsResults', params);
    }

    saveGtRrValues(params) {
        return this.doPut('gt/saveGtRRValues', params);
    }

    deleteGtRrRecord(params) {
        return this.doPut('gt/deleteGtRrRecord', params);
    }

    getRiRecordAuditList(params) {
        return this.doPut('ri/getRiRecordAuditList', params);
    }

    getGtCalibrationRecord(params) {
        return this.doPut('gt/getGtCalibrationRecord', params);
    }

    getGtStdToolsUsed(params) {
        return this.doPut('gt/getGtStdToolsUsed', params);
    }

    getGtStdToolsUsedHistoryList(params) {
        return this.doPut('gt/getGtStdToolsUsedHistoryList', params);
    }

    updateGtCalibResultRecord(params) {
        return this.doPut('gt/updateGtCalibResultRecord', params);
    }

    saveUpdateDeleteCalibStdTools(params) {
        return this.doPut('gt/saveUpdateDeleteCalibStdTools', params);
    }

    getGtPmSchedulingList(params) {
        return this.doPut('gt/getGtPmSchedulingList', params);
    }

    getGtResultToolUsage(params) {
        return this.doPut('gt/getGtResultToolUsage', params);
    }
    getGtCalResultList(params) {
        return this.doPut('gt/getGtCalResultList', params);
    }

    getDateOfExpectedReturnForCheckOut(params) {
        return this.doPut('gt/getDateOfExpectedReturnForCheckOut', params);
    }

    checkOutTransactionOutByEmployee(params) {
        return this.doPut('gt/checkOutTransactionOutByEmployee', params);
    }

    checkOutTransactionOutToSupplier(params) {
        return this.doPut('gt/checkOutTransactionOutToSupplier', params);
    }

    checkOutTransactionOutToCustomer(params) {
        return this.doPut('gt/checkOutTransactionOutToCustomer', params);
    }

    checkOutTransactionOutToTransfer(params) {
        return this.doPut('gt/checkOutTransactionOutToTransfer', params);
    }

    getRiTransactHistList(params) {
        return this.doPut('ri/getRiTransactHistList', params);
    }

    getRiTransactList(params) {
        return this.doPut('ri/getRiTransactList', params);
    }

    getSampleMethodToSampleSizeList(params) {
        return this.doPut('cm/getSampleMethodToSampleSizeList', params);
    }

    sampleMethodToSampleSizeSaveOrUpdate(params) {
        return this.doPut('cm/sampleMethodToSampleSizeSaveOrUpdate', params);
    }

    gtProcessDeleteCritRow(params) {
        return this.doPut('gt/gtProcessDeleteCritRow', params);
    }

    getRiSkipLotTmplList(params) {
        return this.doPut("ri/getRiSkipLotTmplList", params);
    }

    updateSaveRiSkipLotTmpl(params) {
        return this.doPut("ri/updateSaveRiSkipLotTmpl", params);
    }

    getToolForLabelPrinting(params) {
        return this.doPut('gt/getToolForLabelPrinting', params);
    }

    getOpenWorkOrdersForWorkInstructionMassUpdate(params) {
        return this.doPut('getOpenWorkOrdersForWorkInstructionMassUpdate', params);
    }

    getWoOpStepRelForWorkInstrcutionMassUpdate(params) {
        return this.doPut('getWoOpStepRelForWorkInstrcutionMassUpdate', params);
    }

    getRouteOpStepRelForWorkInstrcutionMassUpdate(params) {
        return this.doPut('getRouteOpStepRelForWorkInstrcutionMassUpdate', params);
    }

    getOpenWorkOrdersForRoutingScreenMassUpdate(params) {
        return this.doPut('getOpenWorkOrdersForRoutingScreenMassUpdate', params);
    }

    massUpdateWorkInstructionForRouteCode(params) {
        return this.doPut('massUpdateWorkInstructionForRouteCode', params);
    }

    massUpdateRoutingForWorkOrder(params) {
        return this.doPut('massUpdateRoutingForWorkOrder', params);
    }

    //Material Allocation
    getAllocationStatusList(params) {
        return this.doPut('tcm/cm/allocationStatus/getStatusList', params);
    }

    getActiveWorkOrder(params) {
        return this.doPut('wo/getActiveWorkOrder', params);
    }

    getMaterialAllocationList(params) {
        return this.doPut('im/getMaterialAllocationList', params);
    }

    getMaterialAllocationListWithBlankDataSegment(params) {
        return this.doPut('im/getMaterialAllocationListWithBlankDataSegment', params);
    }

    sfeCureMaterialAllocationRecord(params) {
        return this.doPut('im/sfeCureMaterialAllocationRecord', params);
    }

    getMaterialAllocationListByInvItemNumber(params) {
        return this.doPut('im/addMaterialAllocationToGrid', params);
    }

    deleteInventoryList(params) {
        return this.doPut('im/deleteMaterialAllocation', params);
    }

    saveMaterialAllocations(params) {
        return this.doPut('im/saveMaterialAllocations', params);
    }

    massUpdateWorkInstructionForWorkOrder(params) {
        return this.doPut('massUpdateWorkInstructionForWorkOrder', params);
    }

    getImSetupRevisionList(params) {
        return this.doPut('tcm/getImSetupRevisionList', params);
    }

    saveImSetup(params) {
        return this.doPut('tcm/saveImSetup', params);
    }

    saveOrUpdateTemperatureControlledInventoryModule(params) {
        return this.doPut('savetemperaturecontrolledinventorymoduledata', params);
    }

    // tcm work order relation
    getTcmWorkOrderRelationList(params) {
        return this.doPut('tcm/proc/woRelation/getRelationsList', params);
    }
    validateTcmWorkOrderRelationData(params) {
        return this.doPut('tcm/proc/woRelation/validateRelation', params);
    }
    patchTcmWorkOrderRelationList(params) {
        return this.doPut('tcm/proc/woRelation/patchRelations', params);
    }

    getTcmInventoryList(params) {
        return this.doPut('tcm/queryTcmInventoryList', params);
    }

    getViewTransactionQueryList(params) {
        return this.doPut('tcm/getViewTransactionQueryList', params);
    }

    getViewAllocationQueryList(params) {
        return this.doPut('im/getViewAllocationQueryList', params);
    }

    massUpdateViewAllocationList(params) {
        return this.doPut('im/massUpdateViewAllocationList', params);
    }

    saveOrUpdateInventory(params) {
        return this.doPut('tcm/saveOrUpdateInventory', params);
    }

    getMaxContainerVal(params) {
        return this.doPut('tcm/getMaxContainerVal', params);
    }

    deleteOrReactivateInventory(params) {
        return this.doPut('tcm/deleteOrReactivateInventory', params);
    }

    validatePoData(params) {
        return this.doPut('tcm/validatePoData', params);
    }

    getAdditionalPartData(params) {
        return this.doPut('tcm/getAdditionalPartData', params);
    }

    submitTransactionOutItems(params) {
        return this.doPut('tcm/submitTransactionOutItems', params);
    }

    getTransactionInInventoryStatus(params) {
        return this.doPut('tcm/getTransactionInInventoryStatus', params);
    }

    validateInventoryNumber(params) {
        //return a promise with data

        return this.doPut('tcm/validateInventoryNumber', params);
    }

    getAllInventoryStatusData(params) {
        return this.doPut('tcm/cm/inventoryStatus/getStatusList', params);
    }

    createInventoryStatus(param) {
        return this.doPut('tcm/cm/inventoryStatus/createInventoryStatus', param);
    }

    updateInventoryStatus(param) {
        return this.doPut('tcm/cm/inventoryStatus/updateInventoryStatus', param);
    }

    activateOrDeactivateInventoryStatus(param) {
        return this.doPut('tcm/cm/inventoryStatus/activateOrDeactivateInventoryStatus', param);
    }

    requalifyInventory(params) {
        return this.doPut('tcm/requalification', params);
    }

    getTcmImSetup(params) {
        return this.doPut('tcm/getImSetup', params);
    }

    toolNumLookUp(params) {
        return this.doPut('tcm/validateToolNum', params);
    }

    saveOrUpdateAllocationStatus(params) {
        if (params.tcmAllocStatPk != null) {
            return this.doPut("tcm/cm/allocationStatus/updateAllocationStatus", params);
        } else {
            return this.doPut("tcm/cm/allocationStatus/createAllocationStatus", params);
        }
    }

    deactivateOrActivateAllocationStatus(params) {
        return this.doPut("tcm/cm/allocationStatus/activateOrDeactivateAllocationStatus", params);
    }

    getInventoryStatusByStatusType(params) {
        return this.doPut("tcm/getInventoryStatusByStatusType", params);
    }

    getInventoryRecordForTransactionOut(params) {
        return this.doPut("tcm/getInventoryRecordForTransactionOut", params);
    }

    saveTcmTransactionOutRecord(params) {
        return this.doPut("tcm/saveTcmTransactionOutRecord", params);
    }

    getInventoryItemNumberRecords(params) {
        return this.doPut('tcm/getInventoryItemNumberRecords', params);
    }

    getInventoryRecordForTransactionIn(params) {
        return this.doPut("tcm/getInventoryRecordForTransactionIn", params);
    }

    saveTcmTransactionInRecord(params) {
        return this.doPut("tcm/saveTcmTransactionInRecord", params);
    }

    splitInventoryItemTransactionIn(params) {
        return this.doPut("tcm/splitInventoryItemTransactionIn", params);
    }

    getInvAndInInventoryStatuses(params) {
        return this.doPut("tcm/getInvAndInInventoryStatuses", params);
    }

    getTcmFilteredWorkOrderBomList(params) {
        return this.doPut("tcm/getTcmFilteredWorkOrderBomList", params);
    }

    getAvailableMaterialList(params) {
        return this.doPut("tcm/getAvailableMaterialList", params);
    }

    getAssociatedInventories(params) {
        return this.doPut("ri/getAssociatedInventories", params);
    }

    updateAssociatedInventories(params) {
        return this.doPut("ri/updateAssociatedInventories", params);
    }

    // view transactions list //

    getMaterialInfo(params) {
        return this.doPut("label/getMaterialInfo", params);
    }

    getProductGroupList(params) {
        return this.doPut("ch/getProductGroupList", params);
    }

    saveUpdateProductGroup(params) {
        return this.doPut("ch/saveUpdateProductGroup", params);
    }

    getProductSubgroupList(params) {
        return this.doPut("ch/getProductSubgroupList", params);
    }

    saveUpdateProductSubgroup(params) {
        return this.doPut("ch/saveUpdateProductSubgroup", params);
    }

    getNcValidateDispositionCodes(params) {
        return this.doPut("nc/getNcValidateDispositionCodes", params);
    }

    getPartInfo(params) {
        return this.doPut("SupplierManagement/getPartInfo", params);
    }

    getSupplierData(params) {
        return this.doPut("SupplierManagement/getSupplierData", params);
    }

    getRequalificationData(params) {
        return this.doPut("tcm/getRequalificationData", params);
    }

    getWorkOrderOperationStepsListFindForm(params) {
        return this.doPut('wo/getMatchingWorkOrderOperationStepsRecord', params);
    }

    // MD save/update
    saveOrUpdatemasterDataModule(params) {
        return this.doPut("savemasterdatamoduledata", params);
    }

    getManufacturingPlanQueryList(params) {
        return this.doPut("gd/getManufacturingPlanQueryList", params);
    }

    cancelManufacturingPlanRevision(params) {
        return this.doPut("gd/cancelManufacturingPlanRevision", params);
    }

    applyPriorReleasedManufacturingPlan(params) {
        return this.doPut("gd/applyPriorReleasedManufacturingPlan", params);
    }

    getOperationCodeDetailsListForMfg(params) {
        return this.doPut("gd/getOperationCodeDetailsList", params);
    }

    addRouteToPlanForMfg(params) {
        return this.doPut("gd/addRouteToPlan", params);
    }

    removeRoutingFromPlanForMfg(params) {
        return this.doPut("gd/removeRoutingFromPlan", params);
    }

    applyRoutingOperationStepsForMfg(params) {
        return this.doPut("gd/applyRoutingOperationSteps", params);
    }

    copyPlanRouteStepsForMfg(params) {
        return this.doPut("gd/copyPlanRouteSteps", params);
    }

    updateManufacturingPlanForMfg(params) {
        return this.doPut("gd/updateManufacturingPlan", params);
    }

    downloadMfgPlanReport(params) {
        return this.doPut("gd/getManufacturingPlanReport", params, undefined, { "responseType": "arraybuffer" });
    }

    getSummaryChangesForPlan(params) {
        return this.doPut("gd/getSummaryChangesForPlan", params);
    }

    getPlanningApprovalTypeList(params) {
        return this.doPut("cm/getPlanningApprovalTypeList", params);
    }

    deleteOrReactivateGPlanningApprovalType(params) {
        return this.doPut("cm/deleteOrReactivateGPlanningApprovalType", params);
    }

    saveUpdateGPlanningApprovalType(params) {
        return this.doPut("cm/saveUpdateGPlanningApprovalType", params);
    }

    deleteGPlanApprovalGroup(params) {
        return this.doPut("cm/deleteGPlanApprovalGroup", params);
    }

    saveUpdateGPlanApprovalGroup(params) {
        return this.doPut("cm/saveUpdateGPlanApprovalGroup", params);
    }

    getGPlanApprovalGroupList(params) {
        return this.doPut("cm/getGPlanApprovalGroupList", params);
    }

    getGAApprovals(params) {
        return this.doPut('gd/getGPlanApprovalList', params);
    }

    addOperationCodeToPlan(params) {
        return this.doPut("gd/addOperationCodeToPlan", params);
    }

    createUpdatePlanApprovals(params) {
        return this.doPut("gd/createUpdatePlanApprovals", params);
    }

    readyForPlanApproval(params) {
        return this.doPut("gd/readyForApproval", params);
    }

    cancelPlanApproval(params) {
        return this.doPut("gd/cancelPlanApproval", params);
    }

    cancelChangeEvent(params) {
        return this.doPut("gd/cancelChangeEvent", params);
    }

    sortPlanApprovals(params) {
        return this.doPut("gd/sortPlanApprovals", params);
    }

    saveUpdateApprovalComments(params) {
        return this.doPut("gd/saveUpdateApprovalComments", params);
    }

    getMfgPlanByNumberAndRevision(params) {
        return this.doPut("gd/getMfgPlanByNumberAndRevision", params);
    }
    getWoApprovalValidationResult(params) {
        return this.doPut("wo/workOrderApprovalValidate", params);
    }

    getOperationCodeByPlanAndOperation(params) {
        return this.doPut("gd/getOperationCodeByPlanAndOperation", params);
    }

    getSpecificInstructionBySn(params) {
        return this.doPut("gd/getSpecificInstructionBySn", params);
    }

    getManufacturingPlanForDashboard(params) {
        return this.doPut("gd/getManufacturingPlanForDashBoard", params);
    }

    getAgentInfo(params) {
        return this.doPut("interface/getAgentInfo", params);
    }

    getAgentDetail(params) {
        return this.doPut("interface/getAgentDetail", params);
    }

    getLoginIdDetailList(params) {
        return this.doPut("find/getLoginIdDetailList", params);
    }

    saveAgentsInfo(params) {
        return this.doPut("interface/saveAgentsInfo", params);
    }

    changeAgentStatus(params) {
        return this.doPut("interface/changeAgentStatus", params);
    }

    updateHostOrganizationForAgents(params) {
        return this.doPut("interface/updateHostOrganizationForAgents", params);
    }

    getAgentOverwriteSettings(params) {
        return this.doPut("interface/getAgentOverwriteSettings", params);
    }

    saveAgentOverwriteSettings(params) {
        return this.doPut("interface/saveAgentOverwriteSettings", params);
    }

    uploadIpCriteria(params) {
        return this.doPut("ip/uploadIpCriteria", params);
    }

    uploadIpInspection(params) {
        return this.doPut("ip/uploadIpInspection", params);
    }

    uploadIpCriteriaResults(params) {
        return this.doPut("ip/uploadIpCriteriaResults", params);
    }

    runOnceAgentBackgroundProcessHostToStg(params) {
        return this.doPut("interface/processAgent", params, true);
    }

    forStopBackgroundProcessdAgent(params) {
        return this.doPut("interface/forceStopAgent", params, true);
    }

    runOnceAgentBackgroundProcessSendEmail(params) {
        return this.doPut("interface/processAgent", params);
    }

    runOnceAgentBackgroundProcess(params) {
        return this.doPut("interface/processAgentToTipQa", params);
    }

    detectNewUserLogin() {
        let firstLoginUser = window.localStorage.getItem('loginId');

        if (this.getUser() && firstLoginUser != this.getUser().getLoginId()) {
            $('#newuserDetectMessage').modal('show');
        }
    }

    saveMaterialAllocationListForDataSegment(params) {
        return this.doPut("im/saveMaterialAllocationListForDataSegment", params);
    }

    validateInspectionCompleteForInventoryList(params) {
        return this.doPut("ri/validateInspectionCompleteForInventoryList", params);
    }

    getLoggedInUsersList(params) {
        return this.doPut('getLoggedInUsersList', params);
    }

    getNotificationTemplates(params) {
        return this.doPut("notificationTemplate/getNotificationTemplates", params);
    }

    saveNotificationTemplate(params) {
        return this.doPut("notificationTemplate/saveNotificationTemplate", params);
    }

    deleteNotificationTemplate(params) {
        return this.doPut("notificationTemplate/deleteNotificationTemplate", params);
    }

    getEmailMsg(params) {
        return this.doPut("interface/getEmailMsg", params);
    }

    getMotdQueryResult(params) {
        return this.doPut('getMotdQueryResult', params);
    }

    saveOrUpdateMotd(params) {
        return this.doPut("saveOrUpdateMotd", params);
    }

    deleteMotd(params) {
        return this.doPut("deleteMotd", params);
    }

    getMotdLastRead(params) {
        return this.doPut('getMotdLastRead', params);
    }

    massUpdateInventoryList(params) {
        return this.doPut('tcm/massUpdateInventoryList', params);
    }

    getCa6MPopupData(params) {
        return this.doPut("ca/getCa6MPopupData", params);
    }

    saveCa6MPopupData(params) {
        return this.doPut("ca/saveCa6MPopupData", params);
    }

    getCaSupplierRecoveryDocumentTypes(params) {
        return this.doPut("ca/getCaSupplierRecoveryDocumentTypes", params);
    }

    getCaSupplierRecoveryPopupData(params) {
        return this.doPut("ca/getCaSupplierRecoveryPopupData", params);
    }

    saveCaSupplierRecoveryPopupData(params) {
        return this.doPut("ca/saveCaSupplierRecoveryPopupData", params);
    }

    performSplitTraceability(params) {
        return this.doPut("nc/performSplitTraceability", params);
    }

    updateNcTraceQty(params) {
        return this.doPut("nc/updateNcTraceQty", params);
    }

    getPurchasingDetailForByReceiver(params) {
        return this.doPut('getPurchasingDetailForByReceiver', params);
    }

    perfromNcMassReassCommUpdate(params) {
        return this.doPut("cm/performMassReassCommForNcCa", params);
    }

    massLockRecords(params) {
        return this.doPut("performMassRecordLock", params, true);
    }

    getPopupCodeSetupData(params) {
        return this.doPut("cm/getPopupCodeSetupData", params);
    }

    savePopupCodeSetupData(params) {
        return this.doPut("cm/savePopupCodeSetupData", params);
    }

    getPersonnelIdWithExpiredSkill(params) {
        return this.doPut("tm/getPersonnelIdWithExpiredSkill", params);
    }

    getPnListByInventoryNumber(params) {
        return this.doPut("tcm/getPnListByInventoryNumber", params);
    }

    getLotCodeListByInventoryNumber(params) {
        return this.doPut("tcm/getLotCodeListByInventoryNumber", params);
    }

    getIpCriteriaReqToolList(params) {
        return this.doPut("ip/getIpCriteriaReqToolList", params);
    }

    printMaterialLabel(params) {
        return this.doPut("label/printMaterialLabel", params, undefined, { "responseType": 'arraybuffer' });
    }

    getGtCriteriaReqToolList(params) {
        return this.doPut("gt/getGtCriteriaReqToolList", params);
    }

    printTcmBondingMaterialInfo(params) {
        return this.doPut("label/printBondingMaterialLabel", params, undefined, { "responseType": 'arraybuffer' });
    }

    getRiCriteriaReqToolList(params) {
        return this.doPut("ri/getRiCriteriaReqToolList", params);
    }

    getRiCritRequiredToolsValidationData(params) {
        return this.doPut("ri/getRiCritRequiredToolsValidationData", params);
    }

    getOpCriteriaReqToolList(params) {
        return this.doPut('op/getOpCriteriaReqToolList', params);
    }

    saveRiSubTierAssociation(params) {
        return this.doPut('ri/saveRiSubTierAssociation', params);
    }

    getPartStatusRecord(params) {
        return this.doPut('sm/getPartStatusRecord', params);
    }

    getTraceabilityValidationResult(params) {
        return this.doPut('sfe/getTraceabilityValidationResult', params);
    }

    getMaterialExpirViewOverrideList(params) {
        return this.doPut('tcm/getMaterialExpirSupOverrideList', params);
    }

    getCustomDataCalcRunTimeData(params) {
        return this.doPut('ip/getCustomDataCalcRunTimeData', params);
    }

    saveIpNumCustomDataCalcHist(params) {
        return this.doPut('ip/saveIpNumCustomDataCalcHist', params);
    }

    getCustomElementsByPkList(params) {
        return this.doPut('dataCapture/getCustomElementsByPkList', params);
    }

    getRiCustomDataCalcRunTimeData(params) {
        return this.doPut('ri/getRiCustomDataCalcRunTimeData', params);
    }

    saveRiNumCustomDataCalcHist(params) {
        return this.doPut('ri/saveRiNumCustomDataCalcHist', params);
    }

    getTimeLapseOperationData(params) {
        return this.doPut('sf/getTimeLapseOperationData', params);
    }

    getTimeLapseWarningData(params) {
        return this.doPut('sf/getTimeLapseWarningData', params);
    }

    getCustomDataCalcRunTimeDataForSn(params) {
        return this.doPut('sn/dataCapture/getCustDataCalcRunTimeForSn', params);
    }

    saveCustomDataCalcRunTimeDataForSn(params) {
        return this.doPut('sn/dataCapture/saveCustDataCalcRunTimeForSn', params);
    }

    saveOperationTimeLapseData(params) {
        return this.doPut('dataCapture/createOrUpdateOperationTimeLapse', params);
    }

    getOperationTimeLapseData(params) {
        return this.doPut('dataCapture/getOperationTimeLapseList', params);
    }

    resendErroredEmail(params) {
        return this.doPut("interface/resendErroredEmail", params);
    }

    testSMTPConnection(params) {
        return this.doPut("interface/testSMTPConnection", params);
    }

    getAgentMaintenanceGridColumns(params) {
        return this.doPut('interface/getAgentMaintenanceGridColumns', params);
    }

    getAgentMaintenanceGridData(params) {
        return this.doPut('interface/getAgentMaintenanceGridData', params);
    }

    saveAgentMaintenanceGridData(params) {
        return this.doPut('interface/saveOrUpdateAgentGridMaintenanceData', params);
    }

    getAgentLogUpdates(params) {
        return this.doPut("interface/getAgentLogUpdate", params);
    }

    reprocessPoLineItemRecords(params) {
        return this.doPut("SupplierManagement/reprocessPoLineItemRecords", params);
    }

    getInspectMachineFuncResponse(url, params) {
        return this.doGetFromExternalUrl(url, params, true);
    }

    getAssociatedSupplierSubtiersList(request) {
        return this.doPut('ri/getAssociatedSupplierSubtiersList', request);
    }

    getLowerLevelTransactionTypeList(params) {
        return this.doPut("sf/getTransactionTypeList", params);
    }

    getLowerLevelTransactMaterialGridData(params) {
        return this.doPut("sf/getLowerLevelTransactMaterialGridData", params);
    }

    updateLotTransactionRecord(params) {
        return this.doPut("sf/updateLotTransactionRecord", params);
    }

    updateSnTransactionRecord(params) {
        return this.doPut("sf/updateSnTransactionRecord", params);
    }

    createOutboundRecordNonTcm(params) {
        return this.doPut("sfe/outboundRecordCreationNonTcm", params);
    }

    getWorkinstructionListForWorkOrder(params) {
        return this.doPut("getWorkinstructionListForWorkOrder", params);
    }

    getManufacturingPlanAudits(params) {
        return this.doPut("gd/getManufacturingPlanAuditList", params);
    }

    traceableConfigurationPrintFunction(params) {
        return this.doPut("tc/traceableConfigurationPrintFunction", params, undefined, { "responseType": "arraybuffer" });
    }

    getGVendorRecord(params) {
        return this.doPut("supplierMaster/getGVendor", params);
    }

    saveRiSubtierSuppliers(params) {
        return this.doPut("ri/saveRiSubtierSuppliers", params);
    }

    getSfeWorkOrderPriorityList(params) {
        return this.doPut("getSfeWorkOrderPriorityList", params);
    }

    checkForPrintableWOTravelerReports(params) {
        return this.doPut("checkForPrintableWorkOrderTravelerReports", params);
    }

    dmPrintReportHeader(params) {
        return this.doPut("dm/printReportHeader", params, undefined, { "responseType": "arraybuffer" });
    }

    getChLetterReport(params) {
        return this.doPut("ch/getLetterReport", params, undefined, { "responseType": "arraybuffer" });
    }

    getChListingReport(params) {
        return this.doPut("ch/getListingReport", params, undefined, { "responseType": "arraybuffer" });
    }

    getChParetoReport(params) {
        return this.doPut("ch/getParetoReport", params, undefined, { "responseType": "arraybuffer" });
    }

    getChToCaRelationReport(params) {
        return this.doPut("ch/getCaRelationReport", params, undefined, { "responseType": "arraybuffer" });
    }

    getChToNcRelationReport(params) {
        return this.doPut("ch/getNcRelationReport", params, undefined, { "responseType": "arraybuffer" });
    }

    getChProcessReport(params) {
        return this.doPut("ch/getProcessReport", params, undefined, { "responseType": "arraybuffer" });
    }

    getIpFaiReport(params) {
        return this.doPut("ip/getFaiReport", params, undefined, { "responseType": "arraybuffer" });
    }

    getFirstPassYieldReport(params) {
        return this.doPut("ip/getFirstPassYieldReport", params, undefined, { "responseType": "arraybuffer" });
    }

    getRiFaiReport(params) {
        return this.doPut("ri/getFaiReport", params, undefined, { "responseType": "arraybuffer" });
    }

    printIpLabel(params) {
        return this.doPut("ip/downloadPDFlabel", params, undefined, { "responseType": "arraybuffer" });
    }

    printNcToCh(params) {
        return this.doPut("nc/ncToChRelation", params, undefined, { "responseType": "arraybuffer" });
    }

    printNcHistory(params) {
        return this.doPut("nc/report/history", params, undefined, { "responseType": "arraybuffer" });
    }

    printCaToAm(params) {
        return this.doPut("ca/caToAmRelation", params, undefined, { "responseType": "arraybuffer" });
    }

    printCaHistory(params) {
        return this.doPut("ca/report/history", params, undefined, { "responseType": "arraybuffer" });
    }

    printCaReportsActionPending(params) {
        return this.doPut("ca/report/actionPending", params, undefined, { "responseType": "arraybuffer" });
    }

    printNcToCa(params) {
        return this.doPut("nc/ncToCaRelation", params, undefined, { "responseType": "arraybuffer" });
    }
    printNcAging(params) {
        return this.doPut("nc/aging", params, undefined, { "responseType": "arraybuffer" });
    }

    printGTAssetHistory(params) {
        return this.doPut("gt/gtAssetHistory", params, undefined, { "responseType": "arraybuffer" });
    }

    printNcWorkOrderSpecificRouter(params) {
        return this.doPut("nc/ncWorkOrderSpecificRouter", params, undefined, { "responseType": "arraybuffer" });
    }

    printCaToCh(params) {
        return this.doPut("ca/caToChRelation", params, undefined, { "responseType": "arraybuffer" });
    }

    printCaToNc(params) {
        return this.doPut("ca/CAtoNCRelation", params, undefined, { "responseType": "arraybuffer" });
    }

    printNcListing(params) {
        return this.doPut("nc/report/listing", params, undefined, { "responseType": "arraybuffer" });
    }

    printCaResponsePending(params) {
        return this.doPut("ca/caResponsePending", params, undefined, { "responseType": "arraybuffer" });
    }

    getCaTypesForReport(params) {
        return this.doPut("ca/getCaTypesForReport", params);
    }

    getNcTypesForReport(params) {
        return this.doPut("nc/getNcTypesForReport", params);
    }

    getCaTypeReportTypeRelList(params) {
        return this.doPut('ca/getCaTypeReportTypeRelList', params);
    }

    updateSaveCaReportTypeRelRecord(params) {
        return this.doPut('ca/updateSaveCaReportTypeRelRecord', params);
    }

    updateSaveRskTypeRelCaTypeRecord(params) {
        return this.doPut('rsk/updateSaveRskTypeRelCaTypeRecord', params);
    }

    deleteCaTypeReportTypeRelRecord(params) {
        return this.doPut('ca/deleteCaTypeReportTypeRelRecord', params);
    }

    deleteRskTypeCaTypeRelRecord(params) {
        return this.doPut('rsk/deleteRskTypeCaTypeRelRecord', params);
    }

    getCaReportTypeList(params) {
        return this.doPut('ca/getCaReportTypeList', params);
    }

    createOrUpdateGWorkOrdersPickListRecord(params) {
        return this.doPut("sf/updateGWorkOrdersPickList", params);
    }

    getIpOfflineInspectionDetailList(qryParms) {
        return this.doPut('ip/offlineInspectDetailList', qryParms);
    }

    nonconformanceCreateMultipleFromLinked(request) {
        return this.doPut('Nonconformances/CreateMultipleFromLinked', request);
    }

    tcmWarningOverdueFreezerOrCoolerCalibrations(params) {
        return this.doPut('tcm/warningOverdueFreezerOrCoolerCalibrations', params);
    }

    getGSkillLevelOverrideList(params) {
        return this.doPut('cm/getGSkillLevelOverrideList', params);
    }

    validateSerialNumbers(params) {
        return this.doPut('validateSerialNumbers', params);
    }

    saveCopyWizardGtMasterRecord(params) {
        return this.doPut('gt/saveOrUpdateCopyWizardGtmasterRecords', params);
    }

    validateGVendor(params) {
        return this.doPut('sm/validateGVendors', params);
    }

    printIpInspectionReport(params) {
        return this.doPut('ip/generateReport', params, undefined, { "responseType": "arraybuffer" });
    }

    updateDrillDownOperations (params) {
        return this.doPut('traceableConfiguration/updateDrillDownOperations', params);
    }

    getLoginIdAssociationAuditTrail(params) {
        return this.doPut('getloginidassociationaudittrail', params);
    }

    printInactiveTools(params) {
        return this.doPut("gt/gtInactiveTools", params, undefined, { "responseType": "arraybuffer" });
    }

    printgtOverdueAssetsReport(params) {
        return this.doPut('gt/generateOverdueAssetsReport', params, undefined, { "responseType": "arraybuffer" });
    }

    printGtPmHistoryReport(params) {
        return this.doPut('gt/generatePmHistoryReport', params, undefined, { "responseType": "arraybuffer" });
    }

    printGtAssetsCurrInUseReport(params) {
        return this.doPut('gt/generateAssetsCurrInUseReport', params, undefined, { "responseType": "arraybuffer" });
    }

    inactivateOrActiveCustomer(params) {
        return this.doPut('cm/inactivateOrActiveCustomer', params);
    }

    getSfeBatchRecords(params) {
        return this.doPut('sf/getSfeBatchRecords', params);
    }

    workInstChangeEvent(params) {
        return this.doPut('workInstChangeEvent', params);
    }

    workInstCancelEvent(params) {
        return this.doPut('workInstCancelEvent', params);
    }

    workInstAtChangeEvent(params) {
        return this.doPut('workInstAtChangeEvent', params);
    }

    getAllGtPwadminList(params) {
        return this.doPut('getAllGtPwadminList', params);
    }

    uploadDmDocumentFileAndGetUploadedFileInfo(file, documentStoredAs = 'P', businessUnit) {
        return this.uploadFileMultipart('dm/uploadDmDocument', file, { documentStoredAs, businessUnit });
    }

    updateAttachmentWithMultipart(file, additionalAttributes, hideLoadPanel) {
        if (!additionalAttributes.attachmentGrp) {
            additionalAttributes.attachmentGrp = 0;
        }
        return this.uploadFileMultipart('updateAttachmentWithMultipart', file, additionalAttributes, "attachmentFile", hideLoadPanel ? hideLoadPanel : false);
    }

    copyStepsToWorkOrder(params) {
        return this.doPut('gd/copyStepsToWorkOrder', params);
    }

    getModelNumberInfo(params) {
        return this.doPut('find/getModelNumberInfo', params);
    }

    massUpdateWorkOrderSfePriority(params) {
        return this.doPut('wo/massUpdateSaveSfePriority', params);
    }

    validateRecordAssetNumber(params) {
        return this.doPut('sf/validateRecordAssetInput', params);
    }

    validateAllRecordAssetElementData(params) {
        return this.doPut('sf/validateAllRecordAssetElementData', params);
    }

    getLoggedInUsersHist(params) {
        return this.doPut('getLoggedInUsersHist', params);
    }

    getItemMasterUiConfig(params) {
        return this.doPut('securityGroup/getItemMasterUiConfig', params);
    }

    updateItemMasterUiConfig(params) {
        return this.doPut('securityGroup/updateItemMasterUiConfig', params);
    }

    checkEligibilityToShowRevisionChangeWarning(params) {
        return this.doPut('sf/checkEligibilityToShowRevisionChangeWarning', params);
    }

    saveRevisionWarningAcknowledgment(params) {
        return this.doPut('sf/saveRevisionWarningAcknowledgment', params);
    }

    materialAllocationCureValidate(params) {
        return this.doPut('sf/validateMaterialCureForWorkOrder', params);
    }

    lockGtMaster(params) {
        return this.doPut('gt/lockGtMaster', params, true);
    }

    unlockGtMaster(params) {
        return this.doPut('gt/unlockGtMaster', params);
    }

    getSiRecordsByPOWithRemainingQty(params) {
        return this.doPut('ri/getSiRecordsByPOWithRemainingQty', params);
    }

    updateSiRecordTotalQty(params) {
        return this.doPut('ri/updateSiRecordTotalQty', params);
    }

    validateAssetNumberOrFamily(params) {
        return this.doPut('sn/dataCapture/validateAssetNumberOrFamily', params);
    }

    getNcTraceableHistory(params) {
        return this.doPut('nc/getTraceableHistory', params);
    }

    emailReport(params) {
        return this.doPut('emailReport', params);
    }

    getSavedCustomElementDataForGt(params) {
        return this.doPut('gt/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForGt(params) {
        return this.doPut('gt/dataCapture/saveData', params);
    }

    getDashboardTrendData(params) {
        return this.doPut('dashboard/getDashboardTrendData', params);
    }

    deleteDashboardTrendRow(params) {
        return this.doPut('dashboard/deleteDashboardTrendRow', params);
    }

    getAllowedbusinessUnitList(params) {
        return this.doPut('bu/getBusinessUnitHistory', params);
    }

    testQuery(params) {
        return this.doPut('dashboard/testQuery', params);
    }

    getDashboardConfigListForCreate() {
        return this.doPut('dashboard/getDashboardConfigListForCreate');
    }

    insertDashboardTrendRow(params) {
        return this.doPut('dashboard/insertDashboardTrendRow', params);
    }

    reorderDashboardTrendRows(params) {
        return this.doPut('dashboard/reorderDashboardTrendRows', params);
    }

    getColumnListForFreeForm(params) {
        return this.doPut('dashboard/getColumnList', params);
    }

    getActionCountsForApporvalGroup(params) {
        return this.doPut('dashboard/getActionCountsForApprovalGroup', params);
    }

    refreshTrendData(params) {
        return this.doPut('dashboard/refreshTrendData', params);
    }

    createMultipleGtCriteriaFromCopyWiz(params) {
        return this.doPut('gt/createMultipleGtCriteriaFromCopyWiz', params);
    }

    existingCriteriaList(params) {
        return this.doPut('gt/existingCriteriaList', params);
    }

    validateGtCritsFromCopyWiz(params) {
        return this.doPut('gt/validateGtCritsFromCopyWiz', params);
    }

    getEndUsePartModelList(params) {
        return this.doPut('cm/getEndUsePartModelList', params);
    }

    updateSaveEndUsePartModel(params) {
        return this.doPut('cm/updateSaveEndUsePartModel', params);
    }

    saveEndUsePartModelLoginIdRelation(params) {
        return this.doPut('cm/updateSaveEndUsePartModelLoginIdRelation', params);
    }

    getEndUsePartModelLoginIdRelationList(params) {
        return this.doPut('cm/listEndUsePartModelLoginIdRelations', params);
    }

    massUpdateEndUsePartModelLoginIdRel(params) {
        return this.doPut('cm/massUdpateEndUsePartModelLoginIdRel', params);
    }

    testDefinedQuery(params) {
        return this.doPut('dashboard/testDefinedQuery', params);
    }

    getAllCustomElementsInBatch(params) {
        return this.doPut('dataCapture/getAllElementsForABatch', params);
    }

    saveCustomElementsInBatches(params) {
        return this.doPut('sn/dataCapture/saveDataInBatches', params);
    }

    getBatchRecordsByPks(params) {
        return this.doPut('sf/getBatchRecordsByPks', params);
    }

    getSfeGroupManagemenWoListing(params) {
        return this.doPut('sf/getGroupManagementWoListing', params);
    }

    createSfeWorkOrderGroups(params) {
        return this.doPut('sf/createSfeWorkOrderGroups', params);
    }

    groupManagementSetWorkingQuantity(params) {
        return this.doPut('sf/setWorkingQuantity', params);
    }

    getSavedElementDataForMultipleSn(params) {
        return this.doPut('sn/dataCapture/getSavedDataForMultipleSteps', params);
    }

    deleteSfeWorkOrderGroupRow(params) {
        return this.doPut('sf/deleteSfeWorkOrderGroupRow', params);
    }

    getDefaultDashboardEmailTemplate(params) {
        return this.doPut('dashboard/getDefaultDashboardEmailTemplate', params);
    }

    getGUiAssetSpecData(params) {
        return this.doPut('sn/dataCapture/getGUiAssetSpecData', params);
    }

    applyUpdatePersonnelToSkillRelationRecords(params) {
        return this.doPut('tm/updatePersonnelToSkillRecords', params);
    }

    getSfeInstructionDataForGroupManagement(params) {
        return this.doPut('sf/getInstructionDataForGroupManagement', params);
    }

    getSkillLevelListByLoginId(params) {
        return this.doPut('tm/getSkillLevelListByLoginId', params);
    }

    getSavedCustomElementDataForSr(params) {
        return this.doPut('sr/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForSr(params) {
        return this.doPut('sr/dataCapture/saveData', params);
    }

    validateGtMaster(params) {
        return this.doPut('gt/validateGtMaster', params);
    }

    getSkillsExpirationReport(params) {
        return this.doPut("tm/skillsExpiration", params, undefined, { "responseType": "arraybuffer" });
    }

    getSkillLevelByPersonnelReport(params) {
        return this.doPut('tm/skillLevelByPersonnel', params, undefined, { "responseType": "arraybuffer" });
    }

    getTmTrainingClassHist(params) {
        return this.doPut('tm/getTmTrainingClassHist', params);
    }

    saveOrUpdateApqType(params) {
        return this.doPut('apq/saveOrUpdateApqType', params);
    }

    getApqTypeList(params) {
        return this.doPut('apq/getApqTypeList', params);
    }

    deleteApqType(params) {
        return this.doPut('apq/deleteApqType', params);
    }

    getApqTypeHistList(params) {
        return this.doPut('apq/getApqTypeHistList', params);
    }

    getApqTypeApprGroupRelList(params) {
        return this.doPut('apq/getApqTypeApprGroupRelList', params);
    }

    getApqTypesForReport(params) {
        return this.doPut('apq/getApqTypesForReport', params);
    }

    printApqTrackingReport(params) {
        return this.doPut("apq/getApqTrackingReport", params, undefined, { "responseType": "arraybuffer" });
    }

    updateSaveApqApprGroupRelRecord(params) {
        return this.doPut('apq/updateSaveApqApprGroupRelRecord', params);
    }

    deleteApqTypeApprGroupRelRecord(params) {
        return this.doPut('apq/deleteApqTypeApprGroupRelRecord', params);
    }

    deleteRskTypeApprGroupRelRecord(params) {
        return this.doPut('rsk/deleteRskTypeApprGroupRelRecord', params);
    }

    queryApqList(params) {
        return this.doPut('apq/queryApqList', params);
    }

    getSavedCustomElementDataForApq(params) {
        return this.doPut('apq/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForApq(params) {
        return this.doPut('apq/dataCapture/saveData', params);
    }

    saveOrUpdateAdvProductQualityModule(params) {
        return this.doPut('saveOrUpdateAdvProductQualityModule', params);
    }

    saveOrUpdateFailureModeEffectsModule(params) {
        return this.doPut('saveOrUpdateFailureModeEffectsModule', params);
    }

    saveOrUpdateRiskManagementModule(params) {
        return this.doPut('saveOrUpdateRiskManagementModule', params);
    }

    getSecGrpToApqTypeRelList(params) {
        return this.doPut("securityGroup/apqTypeRel/list", params);
    }

    updateSecGrpToApqTypeRel(params) {
        return this.doPut("securityGroup/apqTypeRel/update", params);
    }

    updateSecGrpToRskTypeRel(params) {
        return this.doPut("securityGroup/rskTypeRel/update", params);
    }

    updateSecGrpToCmTypeRel(params) {
        return this.doPut("securityGroup/cmTypeRel/update", params);
    }

    getApqTypeReportTypeRelList(params) {
        return this.doPut('apq/getApqTypeReportTypeRelList', params);
    }

    getRskTypeRelProcessReportList(params) {
        return this.doPut('rsk/getRskTypeRelProcessReportList', params);
    }

    updateSaveRskTypeRelProcessReportRecord(params) {
        return this.doPut('rsk/updateSaveRskTypeRelProcessReportRecord', params);
    }

    deleteRskTypeRelProcessReportType(params) {
        return this.doPut('rsk/deleteRskTypeRelProcessReportType', params);
    }

    getRskTypeReportTypeRelList(params) {
        return this.doPut('rsk/getRskTypeReportTypeRelList', params);
    }

    getRskTypeRelCaTypeList(params) {
        return this.doPut('rsk/getRskTypeRelCaTypeList', params);
    }

    updateSaveApqReportTypeRelRecord(params) {
        return this.doPut('apq/updateSaveApqReportTypeRelRecord', params);
    }

    deleteApqTypeReportTypeRelRecord(params) {
        return this.doPut('apq/deleteApqTypeReportTypeRelRecord', params);
    }

    getApqTypeTaskPlanTempRelList(params) {
        return this.doPut('apq/getApqTypeTaskPlanTempRelList', params);
    }

    updateSaveApqTypeTaskPlanTempRelRecord(params) {
        return this.doPut('apq/updateSaveApqTypeTaskPlanTempRelRecord', params);
    }

    deleteApqTypeTaskPlanTempRelRecord(params) {
        return this.doPut('apq/deleteApqTypeTaskPlanTempRelRecord', params);
    }

    getApqData(params) {
        return this.doPut('apq/getApqData', params);
    }

    getApqAuxiliaryData(params) {
        return this.doPut('apq/getApqAuxiliaryData', params);
    }

    getApqVoidList(params) {
        return this.doPut('apq/getApqVoidData', params);
    }

    getRskVoidList(params) {
        return this.doPut('rsk/getRskVoidData', params);
    }

    voidApq(params) {
        return this.doPut('apq/voidApqDocument', params);
    }

    deleteApq(params) {
        return this.doPut('apq/delete', params);
    }

    updateGtEscalationVoidDocument(params) {
        return this.doPut("gt/saveOrUpdateGtPreventMaintenance", params);
    }

    getApqProcessReportList(params) {
        return this.doPut('apq/getApqProcessReportList', params);
    }

    getRskProcessReportList(params) {
        return this.doPut('rsk/getRskProcessReportList', params);
    }

    updateSaveApqProcessReportRecord(params) {
        return this.doPut('apq/updateSaveApqProcessReportRecord', params);
    }

    updateSaveRskProcessReportRecord(params) {
        return this.doPut('rsk/updateSaveRskProcessReportRecord', params);
    }

    deleteApqProcessReportRecord(params) {
        return this.doPut('apq/deleteApqProcessReportRecord', params);
    }

    deleteRskProcessReportRecord(params) {
        return this.doPut('rsk/deleteRskProcessReportRecord', params);
    }

    getApqListForEscApq(params) {
        return this.doPut('apq/getApqListForEscApq', params);
    }

    getRskListForEscRsk(params) {
        return this.doPut('rsk/getRskListForEscRsk', params);
    }

    getApqTypeListforCurrentBu(params) {
        return this.doPut('apq/getApqTypeListForEscApq', params);
    }

    saveApqEscalationData(params) {
        return this.doPut('apq/saveApqEscalationData', params);
    }

    saveOrUpdateFmeType(params) {
        return this.doPut('fme/saveOrUpdateFmeType', params);
    }

    getFmeTypeList(params) {
        return this.doPut('fme/getFmeTypeList', params);
    }

    deleteFmeType(params) {
        return this.doPut('fme/deleteFmeType', params);
    }

    getFmeTypeHistList(params) {
        return this.doPut('fme/getFmeTypeHistList', params);
    }

    getFmeTypeApprGroupRelList(params) {
        return this.doPut('fme/getFmeTypeApprGroupRelList', params);
    }

    getFmeTypesForReport(params) {
        return this.doPut('fme/getFmeTypesForReport', params);
    }

    printFmeTrackingReport(params) {
        return this.doPut("fme/getFmeTrackingReport", params, undefined, { "responseType": "arraybuffer" });
    }

    updateSaveFmeApprGroupRelRecord(params) {
        return this.doPut('fme/updateSaveFmeApprGroupRelRecord', params);
    }

    deleteFmeTypeApprGroupRelRecord(params) {
        return this.doPut('fme/deleteFmeTypeApprGroupRelRecord', params);
    }

    queryFmeList(params) {
        return this.doPut('fme/queryFmeList', params);
    }

    getSavedCustomElementDataForFme(params) {
        return this.doPut('fme/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForFme(params) {
        return this.doPut('fme/dataCapture/saveData', params);
    }

    getSavedCustomElementDataForRsk(params) {
        return this.doPut('rsk/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForRsk(params) {
        return this.doPut('rsk/dataCapture/saveData', params);
    }

    getSecGrpToFmeTypeRelList(params) {
        return this.doPut("securityGroup/fmeTypeRel/list", params);
    }

    updateSecGrpToFmeTypeRel(params) {
        return this.doPut("securityGroup/fmeTypeRel/update", params);
    }

    getFmeTypeReportTypeRelList(params) {
        return this.doPut('fme/getFmeTypeReportTypeRelList', params);
    }

    updateSaveFmeReportTypeRelRecord(params) {
        return this.doPut('fme/updateSaveFmeReportTypeRelRecord', params);
    }

    deleteFmeTypeReportTypeRelRecord(params) {
        return this.doPut('fme/deleteFmeTypeReportTypeRelRecord', params);
    }

    getFmeTypeCaTypeRelList(params) {
        return this.doPut('fme/getFmeTypeCaTypeRelList', params);
    }

    updateSaveFmeCaTypeRelRecord(params) {
        return this.doPut('fme/updateSaveFmeCaTypeRelRecord', params);
    }

    deleteFmeTypeCaTypeRelRecord(params) {
        return this.doPut('fme/deleteFmeTypeCaTypeRelRecord', params);
    }

    getFmeTypeTaskPlanTempRelList(params) {
        return this.doPut('fme/getFmeTypeTaskPlanTempRelList', params);
    }

    updateSaveFmeTypeTaskPlanTempRelRecord(params) {
        return this.doPut('fme/updateSaveFmeTypeTaskPlanTempRelRecord', params);
    }

    deleteFmeTypeTaskPlanTempRelRecord(params) {
        return this.doPut('fme/deleteFmeTypeTaskPlanTempRelRecord', params);
    }

    getFmeData(params) {
        return this.doPut('fme/getFmeData', params);
    }

    getFmeAuxiliaryData(params) {
        return this.doPut('fme/getFmeAuxiliaryData', params);
    }

    getFmeVoidList(params) {
        return this.doPut('fme/getFmeVoidData', params);
    }

    voidFme(params) {
        return this.doPut('fme/voidFmeDocument', params);
    }

    voidRsk(params) {
        return this.doPut('rsk/voidRskDocument', params);
    }

    deleteFme(params) {
        return this.doPut('fme/delete', params);
    }

    getFmeProcessReportList(params) {
        return this.doPut('fme/getFmeProcessReportList', params);
    }

    updateSaveFmeProcessReportRecord(params) {
        return this.doPut('fme/updateSaveFmeProcessReportRecord', params);
    }

    deleteFmeProcessReportRecord(params) {
        return this.doPut('fme/deleteFmeProcessReportRecord', params);
    }

    getFmeListForEscFme(params) {
        return this.doPut('fme/getFmeListForEscFme', params);
    }

    getFmeTypeListforCurrentBu(params) {
        return this.doPut('fme/getFmeTypeListForEscFme', params);
    }

    saveFmeEscalationData(params) {
        return this.doPut('fme/saveFmeEscalationData', params);
    }

    fmeSaveMemo(params) {
        return this.doPut('fme/saveMemo', params);
    }

    getGCategoryList(params) {
        return this.doPut("cm/getGCategoryList", params);
    }

    saveUpdateGCategory(params) {
        return this.doPut("cm/saveUpdateGCategory", params);
    }

    saveOrUpdateApqRecord(params) {
        return this.doPut('apq/createOrUpdate', params);
    }

    saveOrUpdateRskRecord(params) {
        return this.doPut('rsk/createOrUpdate', params);
    }

    getApqTypesToCreate(params) {
        return this.doPut('apq/getApqTypesToCreate', params);
    }

    getApqTypeHist(params) {
        return this.doPut('apq/getApqTypeHist', params);
    }

    saveChartOrdersForDashboard(params) {
        return this.doPut('dashboard/saveChartOrdersInGDashboardUserWeb', params);
    }

    getApqSubscriptionList(params) {
        return this.doPut('subscription/getApqSubscriptionList', params);
    }

    updateSaveApqSubscriptionRelation(params) {
        return this.doPut('subscription/updateSaveApqSubscriptionRelation', params);
    }

    deleteApqSubscriptionRelation(params) {
        return this.doPut('subscription/deleteApqSubscriptionRelation', params);
    }

    getApqTaskPlanList(params) {
        return this.doPut('apq/getApqTaskPlanList', params);
    }

    getRskTaskPlanList(params) {
        return this.doPut('rsk/getRskTaskPlanList', params);
    }

    getRskTypePotentialAreasOfImpactList(params) {
        return this.doPut('rsk/getRskTypePotAreaOfImpactList', params);
    }

    deleteRskTypePotAreaOfImpactRecord(params) {
        return this.doPut('rsk/deleteRskTypePotAreaOfImpactRecord', params);
    }

    saveApqTaskPlans(params) {
        return this.doPut('apq/saveApqTaskPlans', params);
    }

    saveOrUpdateFmeRecord(params) {
        return this.doPut('fme/createOrUpdate', params);
    }

    getFmeTypesToCreate(params) {
        return this.doPut('fme/getFmeTypesToCreate', params);
    }

    getFmeTypeHist(params) {
        return this.doPut('fme/getFmeTypeHist', params);
    }

    getFmeSubscriptionList(params) {
        return this.doPut('subscription/getFmeSubscriptionList', params);
    }

    updateSaveFmeSubscriptionRelation(params) {
        return this.doPut('subscription/updateSaveFmeSubscriptionRelation', params);
    }

    deleteFmeSubscriptionRelation(params) {
        return this.doPut('subscription/deleteFmeSubscriptionRelation', params);
    }

    getRskSubscriptionList(params) {
        return this.doPut('subscription/getRskSubscriptionList', params);
    }

    updateSaveRskSubscriptionRelation(params) {
        return this.doPut('subscription/updateSaveRskSubscriptionRelation', params);
    }

    deleteRskSubscriptionRelation(params) {
        return this.doPut('subscription/deleteRskSubscriptionRelation', params);
    }

    getFmeTaskPlanList(params) {
        return this.doPut('fme/getFmeTaskPlanList', params);
    }

    saveFmeTaskPlans(params) {
        return this.doPut('fme/saveFmeTaskPlans', params);
    }

    saveRskTaskPlans(params) {
        return this.doPut('rsk/saveRskTaskPlans', params);
    }

    saveOrUpdateSrLetterDistribution(params) {
        return this.doPut('SupplierPerformance/saveOrUpdateLetterDistribution', params);
    }

    getSrLetterDistributionList(params) {
        return this.doPut('SupplierPerformance/getSrLetterDistributionList', params);
    }

    getApqApprovalsList(params) {
        return this.doPut('apq/getApqApprovalsList', params);
    }

    createOrUpdateApqApproval(params) {
        return this.doPut('apq/createOrUpdateApqApproval', params);
    }

    updateApqApprovalCommentsAndAttach(params) {
        return this.doPut('apq/updateApqApprovalCommentsAndAttach', params);
    }

    saveApprovalList(params) {
        return this.doPut('apq/saveApprovalList', params);
    }

    processToNextAPQStatus(params) {
        return this.doPut('apq/processToNextStatus', params);
    }

    reverseApqRecord(params) {
        return this.doPut('apq/reverseApqRecord', params);
    }

    getApqActionHistoryList(params) {
        return this.doPut('apq/getApqActionHistoryList', params);
    }

    getRskActionHistoryList(params) {
        return this.doPut('rsk/getRskActionHistoryList', params);
    }

    getApqProcessReportTypeList(params) {
        return this.doPut('apq/getApqProcessReportTypeList', params);
    }

    getApqTypeToRptTypeRelList(params) {
        return this.doPut('apq/getApqTypeToRptTypeRelList', params);
    }

    getRskTypeToCaTypeRelList(params) {
        return this.doPut('rsk/getRskTypeToCaTypeRelList', params);
    }

    downloadApqProcessReport(params) {
        return this.doPut("apq/apqProcessReport", params, undefined, { "responseType": "arraybuffer" });
    }

    reassignApqRecord(params) {
        return this.doPut('apq/reassignApqRecord', params);
    }

    reassignRskRecord (params) {
        return this.doPut('rsk/reassignRskRecord', params);
    }

    getFmeApprovalsList(params) {
        return this.doPut('fme/getFmeApprovalsList', params);
    }

    createOrUpdateFmeApproval(params) {
        return this.doPut('fme/createOrUpdateFmeApproval', params);
    }

    updateFmeApprovalCommentsAndAttach(params) {
        return this.doPut('fme/updateFmeApprovalCommentsAndAttach', params);
    }

    saveFmeApprovalList(params) {
        return this.doPut('fme/saveApprovalList', params);
    }

    processToNextFMEStatus(params) {
        return this.doPut('fme/processToNextStatus', params);
    }

    reverseFmeRecord(params) {
        return this.doPut('fme/reverseFmeRecord', params);
    }

    getFmeActionHistoryList(params) {
        return this.doPut('fme/getFmeActionHistoryList', params);
    }

    getFmeProcessReportTypeList(params) {
        return this.doPut('fme/getFmeProcessReportTypeList', params);
    }

    getFmeTypeToRptTypeRelList(params) {
        return this.doPut('fme/getFmeTypeToRptTypeRelList', params);
    }

    downloadFmeProcessReport(params) {
        return this.doPut("fme/fmeProcessReport", params, undefined, { "responseType": "arraybuffer" });
    }

    reassignFmeRecord(params) {
        return this.doPut('fme/reassignFmeRecord', params);
    }

    saveLabelData(params) {
        return this.doPut('saveLabelData', params);
    }

    getRskTypeToRptTypeRelList(params) {
        return this.doPut('rsk/getRskTypeToRptTypeRelList', params);
    }

    exportGanttChart(params) {
        return this.doPut('exportGanttChart', params, undefined, { "responseType": "arraybuffer" });
    }

    getIpSkipLotList(params) {
        return this.doPut('ip/getIpSkipLotList', params);
    }

    ipCheckSkipLotRecord(params) {
        return this.doPut('ip/ipCheckSkipLotRecord', params);
    }

    saveOrUpdateIpSkipLot(params) {
        return this.doPut('ip/saveOrUpdateIpSkipLot', params);
    }

    getIpSkipLotAuditTrail(params) {
        return this.doPut('ip/getIpSkipLotAuditTrail', params);
    }

    modifyBlankIpCriteria(params) {
        return this.doPut('ip/modifyBlankIpCrit', params);
    }

    getIPMasterRelationQueryResult(params) {
        return this.doPut('ip/ipMasterRelationQuery', params);
    }

    getInventoryList(params) {
        return this.doPut('tcm/getInventoryList', params);
    }

    getTcShelfLifeUpdateData(params) {
        return this.doPut('tc/getTcShelfLifeUpdateData', params);
    }

    getLatestInventoryShelfLifeData(params) {
        return this.doPut('tc/getLatestInventoryShelfLifeData', params);
    }

    updateInventoryFromTC(params) {
        return this.doPut('tc/updateInventoryFromTC', params);
    }

    saveSfeGroupNotes(params) {
        return this.doPut('sf/saveSfeGroupNotes', params);
    }

    verifyOpAndGetStepsListForGroupCreation(params) {
        return this.doPut('sf/verifyOpAndGetStepsListForGroupCreation', params, true);
    }

    getCaAssociatedPartNumbersList(params) {
        return this.doPut('ca/getCaAssociatedPartNumbersList', params);
    }

    saveCaAssociatedPartNumber(params) {
        return this.doPut('ca/saveCaAssociatedPartNumber', params);
    }

    deleteCaAssociatedPartNumber(params) {
        return this.doPut('ca/deleteCaAssociatedPartNumber', params);
    }

    getAllOpenGroupsByBusinessUnit(params) {
        return this.doPut('sf/getAllOpenGroupsByBu', params);
    }

    checkSerialsForNcHoldStatusWorkflow(params) {
        return this.doPut('nc/checkSerialsForNcHoldStatusWorkflow', params);
    }

    linkDmAttachmentToRi(params) {
        return this.doPut('dm/linkDmAttachmentToRi', params);
    }

    getSupplierAddressForReport(params) {
        return this.doPut('SupplierPerformance/getSupplierAddressForReport', params);
    }

    reverseOperationStatus(params) {
        return this.doPut('sf/reverseWorkOrderOperation', params);
    }

    getSpecInstOperationInfo(params) {
        return this.doPut('getSpecInstOperationInfo', params);
    }

    checkSerialsForNcHoldStatus(params) {
        return this.doPut('nc/checkSerialsForNcHoldStatus', params);
    }

    getOperatorStatus(params) {
        return this.doPut('SFEDashboard/getOperatorStatus', params);
    }

    getOperatorRecentActivity(params) {
        return this.doPut('SFEDashboard/getOperatorRecentActivity', params);
    }

    getOperatorNcActivity(params) {
        return this.doPut('SFEDashboard/getOperatorNcActivity', params);
    }
    getOperatorSkills(params) {
        return this.doPut('SFEDashboard/getOperatorSkills', params);
    }
    getWorkAssignments(params) {
        return this.doPut('SFEDashboard/getWorkAssignments', params);
    }

    saveSfeOperator(params) {
        return this.doPut('SFEDashboard/saveSfeOperator', params);
    }

    // saveOrUpdateRiskManagementModule(params) {
    //     return this.doPut('saveriskmanagementmoduledata', params);
    // }

    getSecGrpToRskTypeRelList(params) {
        return this.doPut("securityGroup/rskTypeRel/list", params);
    }

    getSecGrpToCmTypeRelList(params) {
        return this.doPut("securityGroup/cmTypeRel/list", params);
    }

    //Risk Management -> Rsk Type
    getRskTypeCurrentList(params) {
        return this.doPut('rsk/getRskTypeList', params);
    }

    getRskTypeHistList(params) {
        return this.doPut('rsk/getRskTypeHistList', params);
    }

    saveOrUpdateRskType(params) {
        return this.doPut('rsk/saveOrUpdateRskType', params);
    }

    deleteRskType(params) {
        return this.doPut('rsk/deleteRskType', params);
    }

    getRskAuxiliaryData(params) {
        return this.doPut('rsk/getRskAuxiliaryData', params);
    }

    getRskApprovalsList(params) {
        return this.doPut('rsk/getRskApprovalsList', params);
    }

    getRskTypesForReport(params) {
        return this.doPut('rsk/getRskTypesForReport', params);
    }
    getRskTypeListforCurrentBu(params) {
        return this.doPut('rsk/getRskTypeListForEscRsk', params);
    }
    getRskTypesToCreate(params) {
        return this.doPut('rsk/getRskTypesToCreate', params);
    }

    lookupLotCode (params, hideLoadPanel = false) {
        return this.doPut('traceableConfiguration/lookupLotCode', params, hideLoadPanel);
    }

    downloadRiLabel(params) {
        return this.doPut("ri/downloadLabel", params, undefined, { "responseType": "arraybuffer" });
    }

    validateMatAllocForSingleUseItemNumber(params) {
        return this.doPut('tcm/validateMatAllocForSingleUseItemNumber', params);
    }

    validateLowerTcForSingleUseItemNumber(params) {
        return this.doPut('tc/validateLowerTcForSingleUseItemNumber', params);
    }

    getTcCompletionApprovalRecords(params) {
        return this.doPut('tc/getTcCompletionApprovalRecords', params);
    }

    massApproveTc(params) {
        return this.doPut('tc/massApproveTc', params);
    }

    massCompleteTc(params) {
        return this.doPut('tc/massCompleteTc', params);
    }

    getLowerLevelListByUlsnList(params) {
        return this.doPut('tc/getLowerLevelListByUlsnList', params);
    }

    getDataSegmentExportListing(params) {
        return this.doPut('sf/getDataSegmentExportListing', params);
    }

    getProcessCodeByOperationStep(params) {
        return this.doPut('ip/getProcessCodeByOperationStep', params);
    }

    getTcmInventoryListByInventories(params) {
        return this.doPut('tcm/getTcmInventoryListMassCompletion', params);
    }

    getRiRecord(params) {
        return this.doPut('ri/getRiRecord', params);
    }

    getRiLotCertificationLetterReport(params) {
        return this.doPut("ri/getRiLotCertificationLetterReport", params, undefined, { "responseType": "arraybuffer" });
    }

    getWorkOrderAssociatedPlan(params) {
        return this.doPut('wo/getWorkOrderAssociatedPlan', params);
    }

    unlockBatchRecord(params, cleanup, hideLoadPanel) {
        if (cleanup) {
            return this.doSyncPut('sf/unlockBatchRecord', params, hideLoadPanel);
        } else {
            return this.doPut('sf/unlockBatchRecord', params, hideLoadPanel);
        }
    }

    lockBatchRecord(params) {
        return this.doPut('sf/lockBatchRecord', params, true);
    }

    validatePermissionToDelete(params) {
        return this.doPut('ac/validatePermissionToDelete', params);
    }

    overrideDataSegment(params) {
        return this.doPut('sf/dataSegmentOverride', params);
    }

    getDataSegmentOverrideList(params) {
        return this.doPut('sf/getDataSegmentOverride', params);
    }

    downloadTravellerReport(params) {
        return this.doPut("workOrderTravelerReport", params, undefined, { "responseType": "arraybuffer" });
    }

    updateWorkOrderHoldStep(params) {
        return this.doPut('wo/updateWorkOrderHoldStep', params);
    }

    downloadMenuItemAccessReport(params) {
        return this.doPut('ac/getMenuItemAccessReport', params, undefined, { "responseType": "arraybuffer" });
    }

    getSupplierProcessCapabilitiesForHist(params) {
        return this.doPut('sm/supplierProcessCapability/history', params);
    }

    getSupplierAuditList(params) {
        return this.doPut('sm/supplierHistory', params);
    }

    getPartStatusBySupplierRevision(params) {
        return this.doPut('sm/getPartStatusBySupplierRevision', params);
    }

    getSupplierAddressBySupplierRevision(params) {
        return this.doPut('sm/supplierAddress/history', params);
    }

    getSupplierReportSetupBySupplierRevision(params) {
        return this.doPut('sm/supplierReportSetup/history', params);
    }

    getSupplierStatusHistBySupplierRevision(params) {
        return this.doPut('sm/supplierStatus/history', params);
    }

    getCommodityStatusBySupplierRevision(params) {
        return this.doPut('sm/getCommodityStatusBySupplierRevision', params);
    }

    getSupplierCurrentRatingBySupplierRevision(params) {
        return this.doPut('sm/currentRating/history', params);
    }

    getDocumentsForSupplierRevision(params) {
        return this.doPut('sm/getDocumentsForSupplierRevision', params);
    }

    getSupplierSurveyResultsBySupplierRevision(params) {
        return this.doPut('sm/surveyResults/history', params);
    }

    getSubtiersForSupplierRevision(params) {
        return this.doPut('sm/getSubtiersForSupplierRevision', params);
    }

    getPartCertificationBySupplierRevision(params) {
        return this.doPut('sm/getPartCertificationBySupplierRevision', params);
    }

    getSavedCustomElementDataForItemMaster(params) {
        return this.doPut('im/dataCapture/getSavedData', params);
    }

    saveImCustomElementData(params) {
        return this.doPut("im/dataCapture/saveData", params);
    }

    getSfeMultipleOperationClockOnWarningData(params) {
        return this.doPut('sf/getMultipleOperationClockWarningData', params);
    }

    saveOrUpdateCharManagement(params) {
        return this.doPut('saveUpdateCharManagement', params);
    }

    updateCharManagementDrawing(file, additionalAttributes) {
        return this.uploadFileMultipart('uploadCharManagementDrawing', file, additionalAttributes);
    }

    queryCharManagement(params) {
        return this.doPut('queryCharManagement', params);
    }
    getCharManagementActivePartNumRelList(params) {
        return this.doPut('getCharManagementActivePartNumRelList', params);
    }

    getCharManagementDrawingFile(params) {
        return this.doPut('getCharManagementDrawingFile', params, undefined, { "responseType": "arraybuffer" });
    }

    getCharManagementBubbles(params) {
        return this.doPut('getCharManagementBubbles', params, true);
    }
    getCharManagementAllBubbles(params) {
        return this.doPut('getCharManagementAllBubbles', params, true);
    }

    completeCharManagement(params) {
        return this.doPut('completeCharManagement', params);
    }

    updateCriteriaListAttachments(params) {
        return this.doPut('updateCriteriaListAttachments', params);
    }

    getCollapsiblePanelStateSettings(loginId, genericName) {
        const params = {
            "loginId":     loginId,
            "moduleId":    'WEB',
            "genericName": genericName
        };

        return this.doPut('getCollapsiblePanelStateSettings', params, true).then(res => res.data);
    }

    setCollapsiblePanelStateSettings(loginId, genericName, panelState, configName) {
        let settings = JSON.stringify(panelState);
        const params = {
            "loginId":     loginId,
            "moduleId":    'WEB',
            "genericName": genericName,
            "configName":  configName,
            "ldata":       settings
        };

        return this.doPut('setCollapsiblePanelStateSettings', params, true).then(res => res.data);
    }

    getExportTypeLists(params) {
        return this.doPut("importexportbusettings/typelists", params);
    }

    importBuSettings(file, overwriteSettings, businessUnit) {
        return this.uploadFileMultipart('importexportbuSettings/importbusettings', file, { overwriteSettings, businessUnit });
    }

    getUpperLevelListForUpdateFromNc(params) {
        return this.doPut("tc/getUpperLevelListForUpdateFromNc", params);
    }

    updateTraceableConfigurationFromNc(params) {
        return this.doPut("tc/updateConfigurationFromNc", params);
    }

    updateActionHistory(params) {
        return this.doPut('nc/updateActionHistory', params);
    }

    queryRskList(params) {
        return this.doPut('rsk/queryRskList', params);
    }

    processToNextRSKStatus(params) {
        return this.doPut('rsk/processToNextStatus', params);
    }

    getRskData(params) {
        return this.doPut('rsk/getRiskManagementData', params);
    }

    getPotentialAreasOfImpactList(params) {
        return this.doPut('rsk/getPotentialAreasOfImpactList', params);
    }

    updateSaveRskPotentialAreasOfImpactRecord(params) {
        return this.doPut('rsk/saveUpdateRskPotentialAreasOfImpactRecord', params);
    }

    updateSaveRskTypePotAreaOfImpactRecord(params) {
        return this.doPut('rsk/updateSaveRskTypePotAreaOfImpactRecord', params);
    }

    getStgTableColumnsAndActiveDirMapping(params) {
        return this.doPut('interface/getStgTableMappingWithActiveDir', params);
    }

    testActiveDirectoryConnection(params) {
        return this.doPut('interface/testActiveDirectoryConnection', params);
    }

    getActiveDirectoryAttributesList(params) {
        return this.doPut('interface/getActiveDirectoryAttributesList', params);
    }

    // CM Type API calls
    getCmTypeList(params) {
        return this.doPut('cm/getCmTypeList', params);
    }

    getCmTypeHistList(params) {
        return this.doPut('cm/getCmTypeHistList', params);
    }

    saveOrUpdateCmType(params) {
        return this.doPut('cm/saveOrUpdateCmType', params);
    }

    deleteCmType(params) {
        return this.doPut('cm/deleteCmType', params);
    }

    saveOrUpdateChangeManagementModule(params) {
        return this.doPut('saveOrUpdateChangeManagementModule', params);
    }

    queryCmList(params) {
        return this.doPut('cm/queryCmList', params);
    }

    saveUpdateChangeDisposition(params) {
        return this.doPut('cm/updateSaveChangeDisposition', params);
    }

    getChangeDispositionList(params) {
        return this.doPut('cm/getChangeDispositionList', params);
    }

    saveUpdateChangeClassification(params) {
        return this.doPut('cm/updateSaveChangeClassification', params);
    }

    getChangeClassificationList(params) {
        return this.doPut('cm/getChangeClassificationList', params);
    }

    saveUpdateChangePriority(params) {
        return this.doPut('cm/updateSaveChangePriority', params);
    }

    getChangePriorityList(params) {
        return this.doPut('cm/getChangePriorityList', params);
    }

    getCmAuxiliaryData(params) {
        return this.doPut('cm/getCmAuxiliaryData', params);
    }

    getCmData(params) {
        return this.doPut('cm/getCmData', params);
    }

    getSavedCustomElementData(params) {
        return this.doPut('generic/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForCm(params) {
        return this.doPut('cm/dataCapture/saveData', params);
    }

    getCmTypesToCreate(params) {
        return this.doPut("cm/getCmTypesToCreate", params);
    }

    saveOrUpdateCmRecord(params) {
        return this.doPut('cm/createOrUpdate', params);
    }

    getCmActionHistoryList(params) {
        return this.doPut('cm/getCmActionHistoryList', params);
    }

    findChangeManagement(params) {
        return this.doPut('find/changeManagement', params);
    }

    deleteCm(params) {
        return this.doPut("cm/delete", params);
    }

    processToNextCMStatus(params) {
        return this.doPut("cm/processToNextStatus", params);
    }

    getExportImportLogs(params) {
        return this.doPut('importexportbuSettings/getExportImportLogs', params);
    }

    getCmTypeApprGroupRelList(params) {
        return this.doPut('cm/getCmTypeApprGroupRelList', params);
    }

    updateSaveCmApprGroupRelRecord(params) {
        return this.doPut('cm/updateSaveCmApprGroupRelRecord', params);
    }

    deleteCmTypeApprGroupRelRecord(params) {
        return this.doPut('cm/deleteCmTypeApprGroupRelRecord', params);
    }

    getCmTypeTaskPlanTempRelList(params) {
        return this.doPut('cm/getCmTypeTaskPlanTempRelList', params);
    }

    updateSaveCmTypeTaskPlanTempRelRecord(params) {
        return this.doPut('cm/updateSaveCmTypeTaskPlanTempRelRecord', params);
    }

    deleteCmTypeTaskPlanTempRelRecord(params) {
        return this.doPut('cm/deleteCmTypeTaskPlanTempRelRecord', params);
    }

    getCmTypeReportTypeRelList(params) {
        return this.doPut('cm/getCmTypeReportTypeRelList', params);
    }

    updateSaveCmReportTypeRelRecord(params) {
        return this.doPut('cm/updateSaveCmReportTypeRelRecord', params);
    }

    deleteCmTypeReportTypeRelRecord(params) {
        return this.doPut('cm/deleteCmTypeReportTypeRelRecord', params);
    }

    getCmTypeToCaTypeList(params) {
        return this.doPut('cm/getCmTypeToCaTypeList', params);
    }

    saveUpdateCmTypeToCaType(params) {
        return this.doPut('cm/saveUpdateCmTypeToCaType', params);
    }

    deleteCmTypeToCaType(params) {
        return this.doPut('cm/deleteCmTypeToCaType', params);
    }

    getCmTaskPlanList(params) {
        return this.doPut('cm/getCmTaskPlanList', params);
    }

    saveCmTaskPlans(params) {
        return this.doPut('cm/saveCmTaskPlans', params);
    }

    getCmApprovalsList(params) {
        return this.doPut("cm/getCmApprovalsList", params);
    }

    createOrUpdateCmApproval(params) {
        return this.doPut("cm/createOrUpdateCmApproval", params);
    }

    saveCmApprovalList(params) {
        return this.doPut("cm/saveCmApprovalList", params);
    }

    updateCmApprovalCommentsAndAttach(params) {
        return this.doPut('cm/updateCmApprovalCommentsAndAttach', params);
    }

    saveCustomElementDataForTraceableConfig(params) {
        return this.doPut('tc/dataCapture/saveData', params);
    }

    getSavedCustomElementDataForTraceableConfig(params) {
        return this.doPut('tc/dataCapture/getSavedData', params);
    }

    getCmSubscriptionList(params) {
        return this.doPut('subscription/getCmSubscriptionList', params);
    }

    updateSaveCmSubscriptionRelation(params) {
        return this.doPut('subscription/updateSaveCmSubscriptionRelation', params);
    }

    deleteCmSubscriptionRelation(params) {
        return this.doPut('subscription/deleteCmSubscriptionRelation', params);
    }

    getCmProcessingGridList(params) {
        return this.doPut('cm/getCmEngChngReqRelList', params);
    }

    saveDeleteCmEngChngReqRel(params) {
        return this.doPut('cm/saveDeleteCmEngChngReqRel', params);
    }

    getDMCategoryListByDmTypeList(params) {
        return this.doPut('dm/getDMCategoryListByDmTypeList', params);
    }

    reassignCmRecord(params) {
        return this.doPut('cm/reassignCmRecord', params);
    }

    getCmProcessReportList(params) {
        return this.doPut('cm/getCmProcessReportList', params);
    }

    updateSaveCmProcessReportRecord(params) {
        return this.doPut('cm/updateSaveCmProcessReportRecord', params);
    }

    deleteCmProcessReportRecord(params) {
        return this.doPut('cm/deleteCmProcessReportRecord', params);
    }

    saveCmEscalationData(params) {
        return this.doPut('cm/saveCmEscalationData', params);
    }

    getCmListForEscCm(params) {
        return this.doPut('cm/getCmListForEscCm', params);
    }

    getCmTypeListforCurrentBu(params) {
        return this.doPut('cm/getCmTypeListForEscCm', params);
    }

    getCmVoidList(params) {
        return this.doPut('cm/getCmVoidList', params);
    }

    voidCm(params) {
        return this.doPut('cm/voidCmDocument', params);
    }

    reverseCmRecord(params) {
        return this.doPut('cm/reverseCmRecord', params);
    }

    getLanguagePropertiesOnly(params) {
        return this.doPut('getLanguagePropertiesOnly', params);
    }

    saveCustomLanguageProperties(params) {
        return this.doPut('saveCustomLanguageProperties', params);
    }

    getCmTypeToRptTypeRelList(params) {
        return this.doPut('cm/getCmTypeToRptTypeRelList', params);
    }

    getCmTypesForReport(params) {
        return this.doPut('cm/getCmTypesForReport', params);
    }

    getCmChangeInfoForReport(params) {
        return this.doPut('cm/getChangeInfoForReport', params);
    }

    saveRskApprovalList(params) {
        return this.doPut("rsk/saveRskApprovalList", params);
    }

    updateRskApprovalCommentsAndAttach(params) {
        return this.doPut('rsk/updateRskApprovalCommentsAndAttach', params);
    }

    reverseRskRecord(params) {
        return this.doPut('rsk/reverseRskRecord', params);
    }

    saveRskEscalationData(params) {
        return this.doPut('rsk/saveRskEscalationData', params);
    }

    getConsumableItemList(params) {
        return this.doPut('gt/getConsumableItemList', params);
    }

    saveOrUpdateConsumableItem(params) {
        return this.doPut('gt/saveOrUpdateConsumableItem', params);
    }

    getConsumableInventoryList(params) {
        return this.doPut('gt/getConsumableInventoryList', params);
    }

    saveOrUpdateConsumableInventory(params) {
        return this.doPut('gt/saveOrUpdateConsumableInventory', params);
    }

    getViewConsumableTransactionsList(params) {
        return this.doPut('gt/getViewConsumableTransactionsList', params);
    }

    checkOutConsumableTransaction(params) {
        return this.doPut('gt/checkOutConsumableTransaction', params);
    }

    checkInConsumableTransaction(params) {
        return this.doPut('gt/checkInConsumableTransaction', params);
    }

    getCustomElementsFromBothOpAndSpecInst(params) {
        return this.doPut('sf/getCustomElementsFromBothOpAndSpecInst', params);
    }

    applyCustomDataChangesFromShopDataToAllBatchesInAGroup(params) {
        return this.doPut('sn/dataCapture/applyCustomChangesToAllBatchInGroupFromShopData', params);
    }

    validateStockRoomLocation(params) {
        return this.doPut('tcm/validateStockRoomLocation', params);
    }

    getExtClockedInDataForCurrentLoggedInUser(params) {
        return this.doPut('sf/getExternalClockedInData', params);
    }

    externalClockInOut(params) {
        return this.doPut('sf/externalClockInOut', params);
    }

    // Setting data for sending clock on/off data to external API

    setSelectedWorkOrderData(data) {
        this.selectedWorkOrderData = data;
    }

    getSelectedWorkOrderData() {
        return this.selectedWorkOrderData;
    }

    setCurrentOperationInfo(data) {
        this.currentOperationInfo = data;
    }

    getCurrentOperationInfo() {
        return this.currentOperationInfo;
    }

    getSfeOperationQuickGridData() {
        return this.sfeOperationQuickGridData;
    }

    setSfeOperationQuickGridData(data) {
        this.sfeOperationQuickGridData = data;
    }

    getOriginalOperationGridData() {
        return this.originalOperationGridData;
    }

    setOriginalOperationGridData(data) {
        this.originalOperationGridData = data;
    }

    updateWorkOrder(params) {
        return this.doPut('updateWorkOrder', params);
    }

    getBatchInformationForWorkOrders(params) {
        return this.doPut('sf/getBatchInformationForWorkOrders', params);
    }

    updateCaActionHistory(params) {
        return this.doPut('ca/updateActionHistory', params);
    }

    getVendorContactInfo(params) {
        return this.doPut('sm/getVendorContactInfo', params);
    }

    saveOrUpdateActionItem(params) {
        return this.doPut('sf/saveOrUpdateActionItem', params);
    }

    getActionItemHistory(params) {
        return this.doPut('sf/getActionItemHistory', params);
    }

    getInactiveDefectCode(params) {
        return this.doPut('cm/getInactiveDefectCode', params);
    }

    getSupervisedLoginIdList(params) {
        return this.doPut('getSupervisedLoginIdList', params);
    }

    getCharManagementPartNumbers(params) {
        return this.doPut('getCharManagementPartNumbers', params);
    }

    getPersonnelIdDeptNum( params ) {
        return this.doPut('tm/getPersonnelIdDeptNum', params);
    }

    getMenuItemAccessMap(params) {
        return this.doPut('getMenuItemAccessMap', params);
    }

    checkWhoRespInternal(params) {
        return this.doPut('checkWhoRespInternal', params);
    }

    getExcludedLocationCodeList(params) {
        return this.doPut('tcm/getExcludedLocationCodeList', params);
    }

    getParentAndChildBuList(params) {
        return this.doPut('getParentAndChildBuList', params);
    }

    getServerIpInfo(params = { "businessUnit": this.getUser().getUserData().businessUnit }) {
        return this.doPut('getServerIp', params);
    }

    refreshAgentServers() {
        return this.doPut('interface/refreshAgentServers');
    }

    removeAgentServers(params) {
        return this.doPut('interface/removeAgentServers', params);
    }

    getRiAssteRecordedHistList(params) {
        return this.doPut('ri/assetsrecordedHistList', params);
    }

    saveToolUsageList(params) {
        return this.doPut("ri/saveToolUsageList", params);
    }

    getRiMultiCriteriaReqToolList(params) {
        return this.doPut("ri/getRiMultiCriteriaReqToolList", params);
    }

    deleteMultipleToolUsage(params) {
        return this.doPut("ri/deleteMultipleToolUsage", params);
    }

    ipSaveToolList(params) {
        return this.doPut('IPInspection/saveToolList', params, true);
    }

    ipDeleteToolList(params) {
        return this.doPut('IPInspection/deleteToolList', params, true);
    }

    gtSaveToolList(params) {
        return this.doPut('GTInspection/saveToolList', params, true);
    }

    gtDeleteToolList(params) {
        return this.doPut('GTInspection/deleteToolList', params, true);
    }

    getGtAssteRecordedHistList(params) {
        return this.doPut('gt/assetsRecordedHistList', params, true);
    }

    getIpAssteRecordedHistList(params) {
        return this.doPut('ip/assetsRecordedHistList', params, true);
    }
    getAgentsAdministrationInfo(params) {
        return this.doPut('interface/getAgentsAdministrationInfo', params);
    }

    saveAgentsAdministrationInfo(params) {
        return this.doPut('interface/saveAgentsAdministrationInfo', params);
    }

    getDefaultContactsWithNames(params) {
        return this.doPut('sm/getDefaultContactsWithNames', params);
    }

    getApprovalGroupSupplierAccessList(params) {
        return this.doPut('ac/apprGroupSuppAccessList', params);
    }

    getApprovalGroupSupplierAccessAuditList(params) {
        return this.doPut('ac/apprGroupSuppAccessAuditList', params);
    }

    addOrDeleteApprGrSuppRel(params) {
        return this.doPut('ac/addOrDeleteApprGrSuppRel', params);
    }

    getOpAndWoSpecificStepsListForGroupCreation(params) {
        return this.doPut('sf/getOpAndWoSpecificStepsListForGroupCreation', params);
    }

    validateOperationCodeForGroupCreation(params) {
        return this.doPut('sf/validateOperationCodeForGroupCreation', params);
    }

    getHostInventoryList(params) {
        return this.doPut('tcm/getHostInventoryList', params);
    }

    getIpRecord(params) {
        return this.doPut("ip/getIpRecord", params);
    }

    getIpLotCertificationLetterReport(params) {
        return this.doPut("ip/getIpLotCertificationLetterReport", params, undefined, { "responseType": "arraybuffer" });
    }

    getModuleLicenseUsageData() {
        return this.doPut("getModuleLicenseUsageData");
    }

    getServerLogs(params) {
        return this.doPut('getServerLogs', params);
    }

    getServerLogsForEmail(params) {
        return this.doPut('getServerLogsForEmail',  params);
    }

    sendServerLogEmail(params) {
        return this.doPut('sendServerLogEmail', params);
    }

    deleteServerLogEmailAttachments(params, hideLoadPanel) {
        return this.doPut('deleteServerLogEmailAttachments', params, hideLoadPanel);
    }

    getClockStateForMultipleStep(params) {
        return this.doPut("sf/getClockStateForMultipleStep", params);
    }

    updateWoOperationStepMfgPctUpdate(params) {
        return this.doPut("sf/updateWoOperationStepMfgPctUpdate", params);
    }

    validateDocumentReassignmentUser(params) {
        return this.doPut("validateDocumentReassignmentUser", params);
    }

    validateDmDocumentReassignmentUser(params) {
        return this.doPut("validateDmDocumentReassignmentUser", params);
    }

    static factory($q, $http, restService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DataService($q, $http, restService);
    }
}

DataService.factory.$inject = [ '$q', '$http', 'restService' ];
export default DataService;
