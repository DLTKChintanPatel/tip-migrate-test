// LINT_TAG BEE6F523F57A6A87C837787984297C7275402D3E73B9F7699B8CA1866DD87C68
'use strict';
import template from './defectLocationQuery.html!text';
import controller from './defectLocationQuery.controller';

let defectLocationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectLocationQueryComponent;
