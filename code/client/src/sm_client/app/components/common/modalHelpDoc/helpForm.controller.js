// LINT_TAG 2B1A220A2AF18F344A8098848EDF98884A154E785B998508E745085B6994A8A7

'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

const NUMBER_OF_LINES = 3;

var parentScope = {};   //I don't know what this is for.
var modalName = '';      //The name of the file with the help content.
var fileData = '';      //The parsed content of the file.
var childScope = {};    //I don't know what this is for, either.
var scope;              //The current scope to reset it.

var currentVari = null;     //Holds the vari so it can be used in the jquery gets.

var fileHelpPage = '';  //The name of the file (with _) that is used by Madcap.
var nameForFocus = '';  //The name of the thing that will gain focus again, after the user closes the modal.

var disableMoreInfoButton = false;  //False when there is more lines in the file that can be displayed.
//When all the lines in a file is dispalyed this will be true and the more info button is disabled.

class HelpFormController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        $log.info("HelpFormController");
        this.name = 'helpForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.vari = this.dataService.returnLanguage();
        childScope = this;
        this.currentVari = this.vari;
    }

    //This method updates the object to hold the most recent data.
    update() {
        if (!this.userData) {
            this.userData = this.dataService.getUser().getUserData();
        }
        if (!this.vari) {
            this.vari = this.dataService.returnLanguage();
        }

        this.modalName = this.vari[0][modalName] ? this.vari[0][modalName] : modalName;
        this.fileData = this.vari[0][fileData] ? this.vari[0][fileData] : fileData;

        this.fileHelpPage = fileHelpPage;
        this.nameForFocus = nameForFocus;

        this.currentVari = this.vari;
    }

    //This method reads the alais.xml file to find the path to the (default) .htm file that holds the content for the modal.
    getFile() {
        var alaisFilePath = "./scripts/helpDoc/WHP/Data/Alias.xml";

        $.get(alaisFilePath, function (data) {
            var dataInString = new XMLSerializer().serializeToString(data);     //Converts .xml file object to a string.
            var dataPath = dataInString.substring(dataInString.indexOf("\"" + fileHelpPage + "\"") + fileHelpPage.length + 2).trim();   //This uses the help page name passed from the html to lookup the correct line in the alias.xml.
            dataPath = dataPath.substring(dataPath.indexOf("Link=") + 5, dataPath.indexOf("ResolvedId")).trim();    //This gets the path after Link=" to ResolvedId.

            var countThingsToRemove = (dataPath.match(/"/g) || []).length;      //Counts the things amount of " to remove. 

            while (countThingsToRemove > 0) {                       //Removes the " from the path.
                dataPath = dataPath.replace("\"", "").trim();
                --countThingsToRemove;
            }

            if (dataPath.charAt(0) == '/') {        //Removes the '/' form the first char, if it exists in dataPath, so there are not two of them.
                dataPath = dataPath.substring(1);
            }

            var filePath = "./scripts/helpDoc/WHP/Content/" + dataPath;       //The path of the file to read in loadContents method.
            childScope.loadContents(filePath);
        });
    }

    //With the file name, this method loads the contents of the (default) .htm file.
    loadContents(filePath) {
        $.get(filePath, function (data) {
            var dataOfFile = data;      //If I used the global fileData, it had problems getting updated, and would display the whole files data, so there is a temp var that will eventually equal it.
            childScope.update();
            //dataOfFile = dataOfFile.substring(dataOfFile.indexOf("<body>") + 6).trim();   //Gets the content form the file in the body.

            /*
    var dataOfFile =  "</aside>" +
                    "<section class=\"main-section\">" +
                        "<div class=\"row outer-row\" data-mc-content-body=\"True\">" +
                            "<h1><a name=\"kanchor1865\"></a>Status Activation</h1>" +
                            "</div" +
                            "</div>" +
                    "</section><a class=\"exit-off-canvas\"></a>" +
                "</section>" +
           "</div>" +

     dataOfFile = dataOfFile.substring(dataOfFile.indexOf("<section class=\"main-section\">") + ("<section class=\"main-section\">").length).trim();
            dataOfFile = dataOfFile.substring(0, dataOfFile.lastIndexOf("</section>"));

            var counterStart = (dataOfFile.match(/<section/g) || []).length;
            var counterEnd = (dataOfFile.match(/<\/section/g) || []).length;

            while(counterEnd > counterStart) {
            	dataOfFile = dataOfFile.substring(0, dataOfFile.lastIndexOf("</section>"));
                --counterEnd;
            }

            console.log(dataOfFile);

            if (dataOfFile.substring(0, 4) == "<div") {
                dataOfFile = dataOfFile.substring(dataOfFile.indexOf('>') + 1).trim();
                dataOfFile = dataOfFile.substring(0, dataOfFile.lastIndexOf("</div")).trim();
            }

            console.log(dataOfFile);
*/
            dataOfFile = dataOfFile.substring(dataOfFile.indexOf("<section class=\"main-section\">") + ("<section class=\"main-section\">").length).trim();

            var counterStart = (dataOfFile.match(/<section/g) || []).length;
            var counterEnd = (dataOfFile.match(/<\/section/g) || []).length;

            while (counterEnd > counterStart) {
                dataOfFile = dataOfFile.substring(0, dataOfFile.lastIndexOf("</section>"));
                --counterEnd;
            }

            console.log(dataOfFile);

            if (dataOfFile.substring(0, 4) == "<div") {
                dataOfFile = dataOfFile.substring(dataOfFile.indexOf('>') + 1).trim();
                dataOfFile = dataOfFile.substring(0, dataOfFile.lastIndexOf("</div")).trim();
            }

            console.log(dataOfFile);



            var displayInfo = false;        //Is something goes wrong in deleting of the title, then this stops the content from being displayed.

            if (dataOfFile.substring(0, 3) == "<h1") {      //Takes out the title in the body of the htm if the h1 tag is used.
                dataOfFile = dataOfFile.substring(dataOfFile.indexOf("</h1>") + 5).trim();
                displayInfo = true;
            }

            if (displayInfo) {
                //dataOfFile = dataOfFile.substring(0, dataOfFile.lastIndexOf("</script"));
                //dataOfFile = dataOfFile.replace(dataOfFile.substring(dataOfFile.indexOf("<script")), "");

                var counter = (dataOfFile.match(/<p/g) || []).length;         //These HTML tags are used to count the lines to be displayed in the modal.
                counter += (dataOfFile.match(/<h/g) || []).length;                //Sub-tags (ex <li>, <tr>, or <th>) are not counted as separate lines.
                counter += (dataOfFile.match(/<ul/g) || []).length;
                counter += (dataOfFile.match(/<table/g) || []).length;
                counter += (dataOfFile.match(/<ol/g) || []).length;
                counter += (dataOfFile.match(/<blockquote/g) || []).length;

                if (counter <= NUMBER_OF_LINES) {
                    disableMoreInfoButton = true;   //If all the help info can be displayed in the modal, then disable the more info button.
                }

                for (var i = dataOfFile.length - 1; i > 0; --i) {   //This algorithm will take out all the extra "lines" from dataOfFile.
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
                    }
                }
            } else {
                dataOfFile = childScope.currentVari[0].NO_INFO_IN_HELP;
            }

            if (!disableMoreInfoButton) {
                var tempDataOfFile = dataOfFile.trim();     //Temp string to delete all the html tags. This will allow us to see what is left (if there are any text between the tags or not).

                if (tempDataOfFile == "") {       //If dataOfFile is empty.
                    dataOfFile = childScope.currentVari[0].NO_INFO_IN_HELP;
                } else {
                    var counter2 = (tempDataOfFile.match(/</g) || []).length;     //The number of '<' there are in the dataOfFile, so we cna check it nothing will be printed out by deleting all the html tags.

                    while (counter2 > 0) {
                        tempDataOfFile = tempDataOfFile.replace(tempDataOfFile.substring(tempDataOfFile.indexOf("<"), tempDataOfFile.indexOf(">") + 1), "");
                        --counter2;     //Deletes all the html tags from '<' to '>' with no text between closed brackets.
                    }

                    if (tempDataOfFile.trim() == "") {        //After the tag removal, is it empty?
                        dataOfFile = childScope.currentVari[0].NO_INFO_IN_HELP;
                    }
                }
            }

            fileData = dataOfFile;
            displayInfo = false;

            scope.$apply();
            childScope.update();        //Update the data in this object.
            angular.element("#helpmodal").modal("show");       //Display the modal.
            document.getElementById("moreInfoButton").disabled = disableMoreInfoButton;     //Sets the more info button to enabled or disabled.
            var modal = document.getElementById('helpmodal');       //Used to check if teh modal has closed or not (from the user clicking outside of it).

            setTimeout(() => {      //This is necessary because the code will run too fast and therefore not allow the focus to be returned.
                window.onclick = function clickFun(e) {
                    if (e.target == modal) {
                        $('#' + nameForFocus).focus();      //Get back focus to the element that the user used to oepen the modal, after it is closed.
                        window.removeEventListener("click", clickFun);
                        disableMoreInfoButton = false;
                    }
                };

                scope.$apply();
            }, 0);
        });
    }

    //Open the Madcap web help page in a new tab. This method is called from a button press in the html.
    openHelp() {
        FMCOpenHelp(fileHelpPage, null, null, null);
    }

    //This method will reset the focus to the element that called it when the user presses either the close or x button.
    resetFocus() {
        setTimeout(() => {
            $('#' + nameForFocus).focus();
            disableMoreInfoButton = false;
        }, 0);
    }
}

//The function that the component.controller calls to open the modal.
export function showHelpForm(pageScope, name, helpPage, currentScope, id) {
    $log.info("showHelpForm");
    parentScope = pageScope;
    modalName = name;
    fileHelpPage = helpPage.toUpperCase();
    nameForFocus = id;
    scope = currentScope;

    childScope.update();
    childScope.getFile();
}

export default HelpFormController;