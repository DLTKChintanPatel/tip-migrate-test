// LINT_TAG 24EC2296AA17B358074A282758938609DDBF8A2C3E660B06384F5BBEA6E9E0BF

import $log from 'hlog';
import {ContentChild, OnInit, OnDestroy, AfterViewInit, Component, ElementRef, ViewChild, TemplateRef, Renderer2 } from '@angular/core';
import { addClassToElement, removeClassFromElement } from '../../../utils/htmlComponentUtils';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { first } from 'rxjs/operators'
import { Subscription } from 'rxjs';
import DataService from '../../../common/dataservice/dataService';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { environment } from 'src/environments/environment';
import { removeNegativeTabIndexFromExistingModals } from 'src/sm_client/app/utils/htmlComponentUtils';
import { isNullOrUndefined, isNullOrEmpty, isNullOrEmptyZeroAsNotNull } from 'src/sm_client/app/utils/objectUtils';
import { TipHelpModalService } from './tipHelpModal.service';

const NUMBER_OF_LINES = 3;

@Component({
  selector: 'tip-help-modal',
  templateUrl: './tipHelpModal.html'
})
export class TipHelpModalComponent implements OnInit, OnDestroy, AfterViewInit {
    userData: any;
    dataService: DataService;
    angularDataService: AngularDataService;
    vari: any;
    currentVari: any;
    modalName: string;
    fileData: any;
    fileHelpPage: any;
    nameForFocus: string;
    disableMoreInfoButton: boolean;
    hasVideo: boolean;
    @ViewChild('helpModal', { static: false }) helpModal: TemplateRef<any>;
    @ViewChild('moreInfoButton', { static: false }) moreInfoButton: ElementRef<any>;

    restoreTabIndex: Function;
    modalRef: BsModalRef;
    map: Map<any, any>;
    name: string;
    tipHelpModalService: TipHelpModalService;
    subscription: Subscription;
    bsModalService: BsModalService;

	constructor(dataService: DataService, angularDataService: AngularDataService, 
         bsModalService: BsModalService, tipHelpModalService: TipHelpModalService,
         private renderer: Renderer2
        ) {
		this.dataService = dataService;
        this.angularDataService = angularDataService;
        this.tipHelpModalService = tipHelpModalService;
        this.bsModalService = bsModalService;

	}

    ngOnInit(): void {
        if (!this.userData) {
            this.userData = this.dataService.getUser().getUserData();
        }
        if (!this.vari) {
            this.vari = this.dataService.returnLanguage();
        }
        this.map = new Map<any, any>();
        this.map.set(18, false);
        this.map.set(112, false);

        this.subscription = this.tipHelpModalService.navItem$
            .subscribe(item => {
                if (item == 'open') {
                    this.showHelpForm(this.tipHelpModalService.name, 
                        this.tipHelpModalService.fileHelpPage, this.tipHelpModalService.id);
                }
            })
    }

    ngAfterViewInit() {
        // set child
    }

    ngOnDestroy(): void {
        this.cleanup();
        this.subscription.unsubscribe();
        if (this.restoreTabIndex) {
            this.restoreTabIndex();
        }
    }

    //This method updates the object to hold the most recent data.
    update() {
        if (!this.userData) {
            this.userData = this.dataService.getUser().getUserData();
        }
        if (!this.vari) {
            this.vari = this.dataService.returnLanguage();
        }

        this.currentVari = this.vari;
    }

    getHelpDocRoot() {
        let helpDocRoot = "../../tipqa-help";
        if (this.userData.businessUnitObj.webHelpRootDir && this.userData.businessUnitObj.webHelpRootDir.includes("tipqa-help")) {
            helpDocRoot = this.userData.businessUnitObj.webHelpRootDir;
        }
        if (!environment.production && !isNullOrEmpty(environment.nonProductionHelpDocRoot)) {
            helpDocRoot = environment.nonProductionHelpDocRoot;
        }
        return helpDocRoot;
    }

    //This method reads the alais.xml file to find the path to the (default) .htm file that holds the content for the modal.
    getFile() {
        let helpDocRoot = this.getHelpDocRoot();
        let alaisFilePath = helpDocRoot + "/helpDoc/WHP/Data/Alias.xml";

        $.get(alaisFilePath, (data) => {
            let dataInString = new XMLSerializer().serializeToString(data);     //Converts .xml file object to a string.
            let dataPath = dataInString.substring(dataInString.indexOf("\"" + this.fileHelpPage + "\"") + this.fileHelpPage.length + 2).trim();   //This uses the help page name passed from the html to lookup the correct line in the alias.xml.
            dataPath = dataPath.substring(dataPath.indexOf("Link=") + 5, dataPath.indexOf("ResolvedId")).trim();    //This gets the path after Link=" to ResolvedId.

            let countThingsToRemove = (dataPath.match(/"/g) || []).length;      //Counts the things amount of " to remove.

            while (countThingsToRemove > 0) {                       //Removes the " from the path.
                dataPath = dataPath.replace("\"", "").trim();
                --countThingsToRemove;
            }

            if (dataPath.charAt(0) == '/') {        //Removes the '/' form the first char, if it exists in dataPath, so there are not two of them.
                dataPath = dataPath.substring(1);
            }

            let filePath = helpDocRoot + "/helpDoc/WHP/Content/" + dataPath;       //The path of the file to read in loadContents method.
            this.loadContents(filePath);
        });
    }

    //With the file name, this method loads the contents of the (default) .htm file.
    loadContents(filePath) {
        $.get(filePath, (data) => {
            let dataOfFile = data;      //If I used the global fileData, it had problems getting updated, and would display the whole files data, so there is a temp let that will eventually equal it.
            this.update();
            dataOfFile = dataOfFile.substring(dataOfFile.indexOf("<body>") + 6).trim();   //Gets the content form the file in the body.
            dataOfFile = dataOfFile.substring(0, dataOfFile.indexOf("</body"));

            let displayInfo = false;        //Is something goes wrong in deleting of the title, then this stops the content from being displayed.

            if (dataOfFile.substring(0, 3) == "<h1") {      //Takes out the title in the body of the htm if the h1 tag is used.
                dataOfFile = dataOfFile.substring(dataOfFile.indexOf("</h1>") + 5).trim();      //Deletes the title within the body.
                displayInfo = true;
            }

            if (displayInfo) {
                let counter = (dataOfFile.match(/<p/g) || []).length;         //These HTML tags are used to count the lines to be displayed in the modal.
                counter += (dataOfFile.match(/<h/g) || []).length;                //Sub-tags (ex <li>, <tr>, or <th>) are not counted as separate lines.
                counter += (dataOfFile.match(/<ul/g) || []).length;
                counter += (dataOfFile.match(/<table/g) || []).length;
                counter += (dataOfFile.match(/<ol/g) || []).length;
                counter += (dataOfFile.match(/<blockquote/g) || []).length;

                if (counter <= NUMBER_OF_LINES) {
                    this.disableMoreInfoButton = true;   //If all the help info can be displayed in the modal, then disable the more info button.
                }

                for (let i = dataOfFile.length - 1; i > 0; --i) {   //This algorithm will take out all the extra "lines" from dataOfFile.
                    if (counter > NUMBER_OF_LINES) {                    //This, intern will make the modal content only print out the number of lines that is specified.
                        if (dataOfFile.length > 2) {    //The html tags that have one char (and '<').
                            if (dataOfFile.substring(i - 1, i + 1) == "<p") {
                                dataOfFile = dataOfFile.substring(0, dataOfFile.lastIndexOf("<p"));
                                --i;        //Set the current char location back one.
                                --counter;
                            }

                            if (dataOfFile.substring(i - 1, i + 1) == "<h") {
                                dataOfFile = dataOfFile.substring(0, dataOfFile.lastIndexOf("<h"));
                                --i;        //Set the current char location back one.
                                --counter;
                            }
                        }

                        if (dataOfFile.length > 3) {    //The html tags that have two chars (and '<').
                            if (dataOfFile.substring(i - 1, i + 2) == "<ul") {
                                dataOfFile = dataOfFile.substring(0, dataOfFile.lastIndexOf("<ul"));
                                i = i - 2;      //Set the current char location back two.
                                --counter;
                            }

                            if (dataOfFile.substring(i - 1, i + 2) == "<ol") {
                                dataOfFile = dataOfFile.substring(0, dataOfFile.lastIndexOf("<ol"));
                                i = i - 2;      //Set the current char location back two.
                                --counter;
                            }
                        }

                        if (dataOfFile.length > 6) {    //The html tags that have five chars (and '<').
                            if (dataOfFile.substring(i - 1, i + 5) == "<table") {
                                dataOfFile = dataOfFile.substring(0, dataOfFile.lastIndexOf("<table"));
                                i = i - 5;      //Set the current char location back five.
                                --counter;
                            }
                        }

                        if (dataOfFile.length > 11) {   //The html tags that have ten chars (and '<').
                            if (dataOfFile.substring(i - 1, i + 10) == "<blockquote") {
                                dataOfFile = dataOfFile.substring(0, dataOfFile.lastIndexOf("<blockquote"));
                                i = i - 10;     //Set the current char location back ten.
                                --counter;
                            }
                        }
                    } else {
                        break;      //When the amount of 'lines' (ps or tables for example) in the modal has been meet, leave the loop.
                    }
                }
            } else {
                dataOfFile = this.currentVari[0].NO_INFO_IN_HELP;
                this.disableMoreInfoButton = false;
            }

            let tempDataOfFile = dataOfFile.trim();     //Temp string to delete all the html tags. This will allow us to see what is left (if there are any text between the tags or not).

            if (tempDataOfFile == "") {       //If dataOfFile is empty.
                dataOfFile = this.currentVari[0].NO_INFO_IN_HELP;
                this.disableMoreInfoButton = false;
            } else {
                let counter2 = (tempDataOfFile.match(/</g) || []).length;     //The number of '<' there are in the dataOfFile, so we cna check it nothing will be printed out by deleting all the html tags.

                while (counter2 > 0) {
                    if (tempDataOfFile.substring(0, 2) == "&#") {           //If the text starts with "&#"", then it is whitespace.
                        tempDataOfFile = tempDataOfFile.substring(tempDataOfFile.indexOf('<'));
                    } else if (tempDataOfFile.trim().charAt(0) != '' && tempDataOfFile.trim().charAt(0) != '<') {
                        break;          //Leave while loop early if text is present.
                    }

                    tempDataOfFile = tempDataOfFile.replace(tempDataOfFile.substring(tempDataOfFile.indexOf("<"), tempDataOfFile.indexOf(">") + 1), "").trim();
                    --counter2;     //Deletes all the html tags from '<' to '>' with no text between closed brackets.
                }

                if (tempDataOfFile.trim() == "") {        //After the tag removal, is it empty?
                    dataOfFile = this.currentVari[0].NO_INFO_IN_HELP;
                    this.disableMoreInfoButton = false;
                }
            }

            this.fileData = dataOfFile;
            this.modifySourcePathForVideoFiles();
            displayInfo = false;
            
            // document.getElementById("moreInfoButton").disabled = this.disableMoreInfoButton;     //Sets the more info button to enabled or disabled.
            // ($(this.moreInfoButton.elementRef) as any).disabled = this.disableMoreInfoButton;     //Sets the more info button to enabled or disabled.
            // this.openModal();
            if (this.disableMoreInfoButton) {
                // addClassToElement('moreInfoButton', 'disabled');
                // let booleanString = this.disableMoreInfoButton ? 'true' : 'false';
                // document.getElementById('moreInfoButton').setAttribute('disabled', booleanString);
                this.renderer.addClass(document.getElementById('moreInfoButton'), 'disabled');
            } else {
                // removeClassFromElement('moreInfoButton', 'disabled');
                // document.getElementById('moreInfoButton').removeAttribute('disabled');
                this.renderer.removeClass(document.getElementById('moreInfoButton'), 'disabled');
            }
            
            this.openModal();
            
            let modal = document.getElementById('helpModal');       //Used to check if the modal has closed or not (from the user clicking outside of it).

            setTimeout(() => {      //This is necessary because the code will run too fast and therefore not allow the focus to be returned.
                let clickFun = (e) => {
                    if (e.target == modal) {
                        if (!isNullOrEmptyZeroAsNotNull(this.nameForFocus)) {
                            document.getElementById(this.nameForFocus).focus(); //Get back focus to the element that the user used to oepen the modal, after it is closed.
                        }
                        window.removeEventListener("click", clickFun);
                        this.disableMoreInfoButton = false;
                    }
                };

                window.onclick = clickFun;
            }, 0);
        });
    }

    //Open the Madcap web help page in a new tab. This method is called from a button press in the html.
    openHelp() {
        let helpDocRoot = this.getHelpDocRoot();
        let helpDocAppExt = environment.helpDocAppPathExt;
        window.open(helpDocRoot + helpDocAppExt+ this.fileHelpPage, '_blank');
    }

    //This method will reset the focus to the element that called it when the user presses either the close or x button.
    resetFocus() {
        if (this.hasVideo) {
            $('video').trigger('pause');
        }
        setTimeout(() => {
            this.modalRef.hide();
            this.cleanup();
            if (!isNullOrEmptyZeroAsNotNull(this.nameForFocus)) {
                document.getElementById(this.nameForFocus).focus(); 
            }
            this.disableMoreInfoButton = false;
        }, 0);
    }

    modifySourcePathForVideoFiles() {
        $log.info("MODIFY SOURCE");
        $log.info(this.fileData);
        if (this.fileData && this.fileData.includes("<video")) {
            this.hasVideo = true;

            // Video Element
            let startIndex = this.fileData.indexOf("<video");
            let endIndex = this.fileData.indexOf("</video>");
            let videoElement = this.fileData.substring(startIndex, endIndex);
            $log.info(videoElement);

            // Video Element Source
            startIndex = videoElement.indexOf("src=");
            endIndex = videoElement.indexOf(".mp4");
            let videoElementSrc = videoElement.substring(startIndex + 5, endIndex + 4);
            $log.info("OLD SOURCE: " + videoElementSrc);

            let newSrc = videoElementSrc.replaceAll("../", "");
            if (this.userData.businessUnitObj.webHelpRootDir && this.userData.businessUnitObj.webHelpRootDir.includes("tipqa-help")) {
                newSrc = this.userData.businessUnitObj.webHelpRootDir + "/helpDoc/WHP/Content/" + newSrc;
                newSrc = newSrc.replaceAll(" ", "%20");
            } else {
                newSrc = "../../tipqa-help/helpDoc/WHP/Content/" + newSrc;
            }

            $log.info("NEW SOURCE: " + newSrc);
            this.fileData = this.fileData.replace(videoElementSrc, newSrc);
            $log.info(this.fileData);
        } else {
            this.hasVideo = false;
        }
    }

    openModal() {
        this.restoreTabIndex = removeNegativeTabIndexFromExistingModals();
        this.modalRef = this.bsModalService.show(this.helpModal, {
          keyboard: true,
          ignoreBackdropClick: false,
          animated: false,
        });
        this.modalRef.onHidden
          .pipe(first())
          .subscribe(() => {
            this.resetFocus();
            if (this.restoreTabIndex) {
              this.restoreTabIndex();
            }
            this.restoreTabIndex = null;
        });
    }

    cleanup() {
        this.name = "";
        this.fileHelpPage = "";
        this.tipHelpModalService.close();
    }

    //The function that the component.controller calls to open the modal.
    showHelpForm(name, helpPage, id) {
        $log.info("showHelpForm");
        this.modalName = name;
        this.fileHelpPage = isNullOrUndefined(helpPage)? helpPage: helpPage.toUpperCase();
        this.nameForFocus = id;

        this.update();
        this.getFile();
    }  

}

  



