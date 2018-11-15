// LINT_TAG D7FC5035886D84A9AC6045F130D7BCE5380196BE25C09BCB87E8129BDC4A1EFC
'use strict';
import template from './keyWordList.html!text';
import controller from './keyWordList.controller';

let keyWordListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keyWordListComponent;
