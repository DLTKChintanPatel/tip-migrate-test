// LINT_TAG 5200F5372E6869070DB157A584D1F8D74E27B21F1C3D2392D73FE90FEC4CB6DF
'use strict';
import template from './codeUsage.html-modified.js';
import controller from './codeUsage.controller';

let codeUsageComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default codeUsageComponent;