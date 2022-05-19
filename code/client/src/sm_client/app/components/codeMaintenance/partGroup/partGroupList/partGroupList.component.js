// LINT_TAG 46EA62E350E37E26276E9D9A6ECAC7A582095B66F32FF149EDDAC02BC19735F4
'use strict';
import template from './partGroupList.html-modified.js';
import controller from './partGroupList.controller';

let partGroupListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupListComponent;
