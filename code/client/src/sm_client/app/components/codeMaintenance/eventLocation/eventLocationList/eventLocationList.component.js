// LINT_TAG B294A35DBEF2A75D6A0F47D5BE84C26A1C7F603091957BAEF58083E61091E82C
'use strict';
import template from './eventLocationList.html!text';
import controller from './eventLocationList.controller';

let eventLocationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default eventLocationListComponent;
