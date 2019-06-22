// LINT_TAG C5FF32071E39B66B0DC1F7B773CE2D848F253923FE3BAEBA5EAA2F676506D815
'use strict';
import template from './riPartGroupToCommonCrit.html!text';
import controller from './riPartGroupToCommonCrit.controller';

let riPartGroupToCommonCritComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPartGroupToCommonCritComponent;