// LINT_TAG CCF8B4778A5E2E95B2CA3153803268CCD1C2DED5971D64D0CE30DCE584EB1380
'use strict';
import template from './caCategoryQuery.html!text';
import controller from './caCategoryQuery.controller';

let caCategoryQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caCategoryQueryComponent;
