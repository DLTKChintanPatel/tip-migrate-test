// LINT_TAG 4DE65EFEFA1864CD37D7FEDEAEC5BCC0619B66C1F449D2D50DF3D11327F85A87
'use strict';
import template from './chEscalationList.html-modified.js';
import controller from './chEscalationList.controller';

let chEscalationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chEscalationListComponent;
