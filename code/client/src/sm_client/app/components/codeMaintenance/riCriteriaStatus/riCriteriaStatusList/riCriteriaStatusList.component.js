// LINT_TAG B44AB4E81DC61DAA2A32F7C031CE366135C6D3AA52D957787EC91FF2CF1EA40A
'use strict';
import template from './riCriteriaStatusList.html!text';
import controller from './riCriteriaStatusList.controller';

let riCriteriaStatusListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCriteriaStatusListComponent;
