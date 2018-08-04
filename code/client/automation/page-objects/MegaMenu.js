'use strict';
var Header = requirePO('MegaMenu/Header');
var SideBar = requirePO('MegaMenu/SideBar');
var Settings = requirePO('MegaMenu/Settings');

var SupplierManagement = requirePO('MegaMenu/Modals/SupplierManagement');

var MegaMenu = function () {
    var self = this;
    self.name = 'MegaMenu';
    self.header = Header;
    self.settings = Settings;
    self.sideBar = SideBar;

    self.modals = {
        supplierManagement: SupplierManagement
    };
}
module.exports = new MegaMenu();
