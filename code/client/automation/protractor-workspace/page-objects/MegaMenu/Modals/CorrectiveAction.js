'use strict';
var sideBar = requirePO('MegaMenu/SideBar');
var CorrectiveAction = function() {
    var self = this;
    self.parent = sideBar;
    self.name = self.parent.name + '.CorrectiveAction';
    //Use this format for all other Mega Menu modals. If you don't ensure the div#megaMenu is being displayed as Style: Block,
    //then the scope will always be present after opening that submenu the first time, causing navigation to fail.
    self.scope = $('div#megaMenu[style="display: block;"]').element(by.xpath("//div[contains(@class, 'modal-body') and contains(.//div, 'Corrective Action')]"));
    self.link = self.parent.correctiveActionLink;

    //Process section:
    self.correctiveActionLink = self.scope.$('a[ui-sref="app.correctiveaction.calist"]');

    //Reports section: (empty for now)

    //Administration section: (empty for now)

    //Set Up section: (empty for now)
}
module.exports = new CorrectiveAction();