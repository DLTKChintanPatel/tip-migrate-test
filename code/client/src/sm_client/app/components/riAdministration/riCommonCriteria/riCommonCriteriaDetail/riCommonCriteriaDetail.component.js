// LINT_TAG EF262FD1909C49FAC52C7FDA44E9EA9F8D44F7C926B0341249F19A5A37170F7
'use strict';
import template from './riCommonCriteriaDetail.html!text';
import controller from './riCommonCriteriaDetail.controller';

let riCommonCriteriaDetailsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCommonCriteriaDetailsComponent;
