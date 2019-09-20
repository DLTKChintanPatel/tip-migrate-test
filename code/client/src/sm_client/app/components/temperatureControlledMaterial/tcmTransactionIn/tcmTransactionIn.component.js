// LINT_TAG 4E39B9CBA4838455ECA206C5AF0562A55AB343C6E7CF56B9DB29B53F75953794
'use strict';
import template from './tcmTransactionIn.html!text';
import controller from './tcmTransactionIn.controller';

let tcmTransactionInComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tcmTransactionInComponent;
