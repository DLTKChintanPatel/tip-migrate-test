// LINT_TAG C77F999DBB2B8909B037C1B1B791A4D346D7084B16BE767DB00325C9BFE1CEBB
'use strict';
import template from './itemMaster.html!text';
import controller from './itemMasterState.controller';

let itemMasterComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterComponent;