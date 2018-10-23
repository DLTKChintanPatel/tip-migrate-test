// LINT_TAG CC85C145D7A4F4ADAA60E3263DBB6500D0DE3731078AE3D5A04F71147B661B0A
'use strict';
import template from './apprGrpRelationOverview.html!text';
import controller from './apprGrpRelationOverview.controller';

let apprGrpRelationOverviewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default apprGrpRelationOverviewComponent;
