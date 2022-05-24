// LINT_TAG 757DA55DC7AA8822762041FD30EB1432E6C5EB0CE8E8A35235628837F62D5B4D
'use strict';
import template from './riSkipLotGeneralQuery.html-modified.js';
import controller from './riSkipLotGeneralQuery.controller';

let riSkipLotGeneralQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riSkipLotGeneralQueryComponent;
