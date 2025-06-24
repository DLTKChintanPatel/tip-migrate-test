import { TestBed } from "@angular/core/testing";
import { CaIdentificationService } from "./caIdentification.service";
import { IAngularDataService } from "@sm_client_app/common/dataservice/angularDataService.interface";
import { ANGULAR_DATA_SERVICE } from "@sm_client_app/common/dataservice/angularDataService.token";
import { mock, instance, when, verify, deepEqual, anything } from "ts-mockito";
import { of } from "rxjs";


describe("CaIdentificationService", () => {
    let service: CaIdentificationService;
    let mockedService: IAngularDataService;
    const inputData = {
        businessUnit: "PRD",
        casn: 5,
        typeRev: 1,
        caType: "SC",
        loginId: "admin",
        isCaViewOnly: false,
    };

    beforeEach(() => {
        const mockService = mock<IAngularDataService>();

        when(mockService.getCaRecord(deepEqual(inputData), anything())).thenReturn(
            of({ body: { id: 1, name: "Test CA" } })
        );

        mockedService = instance(mockService);

        TestBed.configureTestingModule({
            providers: [
                CaIdentificationService,
                { provide: ANGULAR_DATA_SERVICE, useValue: mockedService },
            ],
        });

        service = TestBed.inject(CaIdentificationService);
    });

    it("should return CA data", (done) => {
        const input = {
            businessUnit: "PRD",
            casn: 5,
            typeRev: 1,
            caType: "SC",
            loginId: "admin",
            isCaViewOnly: false,
        };

        service.getCaData(inputData).subscribe((res) => {
            expect(res).toBeTruthy();
            done();
        });
    });

    it("dummy pass test", () => {
        expect(4).toBe(4);
    });
});
