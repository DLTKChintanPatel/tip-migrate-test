// LINT_TAG 8A69DF86E9251AAA72AF8BF72A37A5B66C274F630436F4DBDFCE2770C147F499
'use strict';
import template from './amTypeList.html!text';
import controller from './amTypeList.controller';

let amTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeListComponent;