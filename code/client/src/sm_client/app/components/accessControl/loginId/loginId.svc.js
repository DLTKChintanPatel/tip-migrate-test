// LINT_TAG 168C314D1B08F8FF66AC63DCC6005339BFA44AFB2B80AF7B36E66642CECE38F9
'use strict';

class LoginIdService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    addSupplierAccess(newSupplierAccessList) {
        const promises = newSupplierAccessList.map(supplierAccess => {
            return this.dataService.addLoginIdSupplierAccess({
                loginId: supplierAccess.loginId,
                businessUnit: supplierAccess.businessUnit,
                supplier: supplierAccess.supplier,
                isDefault: supplierAccess.isDefault
            });
        });

        return Promise.all(promises);
    }

    deleteSupplierAccess(deletedSupplierAccessList) {
        const promises = deletedSupplierAccessList.map(supplierAccess => {
            return this.dataService.deleteLoginIdSupplierAccess({
                acIdSupplierRelPk: supplierAccess.acIdSupplierRelPk
            });
        });

        return Promise.all(promises);
    }

    setDefaultLoginIdSupplierAccess(currentDefaultSupplierData) {
        return this.dataService.setDefaultLoginIdSupplierAccess(currentDefaultSupplierData);
    }

    saveOrUpdateLoginId( params ) {
        return this.dataService.saveOrUpdateLoginId(params).then(result => result.data);
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new LoginIdService( dataService );
    }
}

LoginIdService.factory.$inject = [ 'dataService' ];
export default LoginIdService;
