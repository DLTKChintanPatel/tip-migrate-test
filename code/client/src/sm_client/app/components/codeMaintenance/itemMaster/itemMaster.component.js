// LINT_TAG 7E66E0747A667A001BB57A43251669264CED6904060A0BE8625CB890892F5B3B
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