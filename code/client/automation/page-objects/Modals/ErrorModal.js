var ErrorModal = function() {
    var self = this;
    //If the error modal is NOT displayed it's style attribute will = "display: none;"
    //If the error modal IS displayed it's style attribute will = "display: block;"
    self.scope = $('div#warningMess[style="display: block;"]');
    self.errorBody = self.scope.$('div.modal-body');
    self.okButton = self.scope.$('button[ng-click="vm.processError()"]');
    self.dismissButton = self.scope.$('button[data-dismiss="modal"]');

    self.dismiss = function() {
        try {
            self.okButton.click();
        } catch(e) {
            self.dismissButton.click();
        }
    };

    self.getError = function() {
        return self.errorBody.getAttribute('innerText').then(function(text) {
            return text.trim();
        });
    };
}
module.exports = new ErrorModal();