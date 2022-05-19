// LINT_TAG 9C8DFA64FF719212AE5D18DE0BB4E18A393D4084C94DAD9422FEC092A9D54EAA
'use strict';
import template from './riSkipLotGeneral.html-modified.js';
import controller from './riSkipLotGeneralState.controller';

let riSkipLotGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riSkipLotGeneralComponent;
