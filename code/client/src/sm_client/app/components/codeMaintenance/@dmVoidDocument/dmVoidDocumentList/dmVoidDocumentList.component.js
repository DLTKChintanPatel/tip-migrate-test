// LINT_TAG D1CFDFD986116F20D8A89D69D5C926E070F3D75395665FC4B6E07297ED936406
'use strict';

import template from './dmVoidDocumentList.html!text';
import controller from './dmVoidDocumentList.controller';

let dmVoidDocumentListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmVoidDocumentListComponent;