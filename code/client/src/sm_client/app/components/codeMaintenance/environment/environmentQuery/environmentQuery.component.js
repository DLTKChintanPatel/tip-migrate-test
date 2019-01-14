// LINT_TAG E9538EF1214531ACF9BA646C86454E11CB4F4DAF1CA26B64BBE6159CE253D075
'use strict';
import template from './environmentQuery.html!text';
import controller from './environmentQuery.controller';

let environmentQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default environmentQueryComponent;
