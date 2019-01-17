// LINT_TAG 288101B8BE77187D8D6B18F8FFD5A83D2F2281FBBF6AAC637EDEE9A5370F4EEE
'use strict';
import template from './caCategoryList.html!text';
import controller from './caCategoryList.controller';

let caCategoryListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caCategoryListComponent;
