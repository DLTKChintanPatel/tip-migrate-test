// LINT_TAG 859122F5A866F26F93AC8689B8A8A004DFAE7CF9D635983493A955159B9E79CC
'use strict';
import template from './ipTypeParamsList.html-modified.js';
import controller from './ipTypeParamsList.controller';

let ipTypeParamsListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipTypeParamsListComponent;
