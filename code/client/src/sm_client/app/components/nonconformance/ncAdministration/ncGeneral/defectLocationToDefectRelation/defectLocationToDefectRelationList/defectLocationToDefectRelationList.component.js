// LINT_TAG 310944DED5AE41A87C863B21CA0739E78FA2195DF3D0D3375A37152803CEB16B
'use strict';

import template from './defectLocationToDefectRelationList.html!text';
import controller from './defectLocationToDefectRelationList.controller';

let defectLocationToDefectRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default defectLocationToDefectRelationListComponent;