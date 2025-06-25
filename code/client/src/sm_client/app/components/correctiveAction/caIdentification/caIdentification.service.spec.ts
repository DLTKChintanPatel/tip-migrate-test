import { TestBed } from "@angular/core/testing";
import { of, throwError } from "rxjs";
import { provideHttpClientTesting } from "@angular/common/http/testing";
import { CaIdentificationService } from "./caIdentification.service";
import { CorrectiveActionRequestDTO } from "src/sm_client/app/common/dataservice/dto/correctiveActionRequestDTO.model";
import { HttpClient, provideHttpClient } from "@angular/common/http";
import { RestService } from "src/sm_client/app/common/dataservice/restService.service";
import { IAngularDataService } from "src/sm_client/app/common/dataservice/IAngularDataService.interface";
import { ANGULAR_DATA_SERVICE } from "src/sm_client/injection-tokens";

class MockAngularDataService implements IAngularDataService {
    getCaRecord = jest.fn();
}

describe("CaIdentificationService", () => {
    let service: CaIdentificationService;
    let mockAngularDataService: MockAngularDataService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                CaIdentificationService,
                {
                    provide: ANGULAR_DATA_SERVICE,
                    useClass: MockAngularDataService,
                },
            ],
        });

        service = TestBed.inject(CaIdentificationService);
        mockAngularDataService = TestBed.inject(
            ANGULAR_DATA_SERVICE
        ) as unknown as MockAngularDataService;
    });

    it("should be created", () => {
        expect(service).toBeTruthy();
    });

    describe("getCaData", () => {
        it("should call getCaRecord and return mapped response body when data is provided", () => {
            const inputData = {
                businessUnit: "TEST_BU",
                casn: 12345,
                typeRev: 1,
                caType: "SUPPLIER",
                loginId: "testuser",
                isCaViewOnly: false,
            };

            const mockResponse = {
                body: {
                    caResults: { id: 1, title: "Test CA" },
                    recordAlreadyLocked: false,
                },
            };

            const expectedRequest: CorrectiveActionRequestDTO = {
                businessUnit: "TEST_BU",
                casn: 12345,
                typeRev: 1,
                caType: "SUPPLIER",
                loginId: "testuser",
                isCaViewOnly: false,
            };

            mockAngularDataService.getCaRecord.mockReturnValue(
                of(mockResponse)
            );

            service.getCaData(inputData).subscribe((result) => {
                expect(result).toEqual(mockResponse.body);
            });

            expect(mockAngularDataService.getCaRecord).toHaveBeenCalledWith(
                expectedRequest,
                false
            );
        });

        it("should return undefined when no data is provided", () => {
            const result = service.getCaData(null);
            expect(result).toBeUndefined();
            expect(mockAngularDataService.getCaRecord).not.toHaveBeenCalled();
        });

        it("should return undefined when undefined data is provided", () => {
            const result = service.getCaData(undefined);
            expect(result).toBeUndefined();
            expect(mockAngularDataService.getCaRecord).not.toHaveBeenCalled();
        });

        it("should handle partial data and create request with available fields", () => {
            const inputData = {
                businessUnit: "PARTIAL_BU",
                casn: 67890,
            };

            const mockResponse = {
                body: {
                    caResults: { id: 2, title: "Partial CA" },
                },
            };

            const expectedRequest: CorrectiveActionRequestDTO = {
                businessUnit: "PARTIAL_BU",
                casn: 67890,
                typeRev: undefined,
                caType: undefined,
                loginId: undefined,
                isCaViewOnly: undefined,
            };

            mockAngularDataService.getCaRecord.mockReturnValue(
                of(mockResponse)
            );

            service.getCaData(inputData).subscribe((result) => {
                expect(result).toEqual(mockResponse.body);
            });

            expect(mockAngularDataService.getCaRecord).toHaveBeenCalledWith(
                expectedRequest,
                false
            );
        });

        it("should handle empty object data", () => {
            const inputData = {};

            const mockResponse = {
                body: {
                    caResults: null,
                },
            };

            const expectedRequest: CorrectiveActionRequestDTO = {
                businessUnit: undefined,
                casn: undefined,
                typeRev: undefined,
                caType: undefined,
                loginId: undefined,
                isCaViewOnly: undefined,
            };

            mockAngularDataService.getCaRecord.mockReturnValue(
                of(mockResponse)
            );

            service.getCaData(inputData).subscribe((result) => {
                expect(result).toEqual(mockResponse.body);
            });

            expect(mockAngularDataService.getCaRecord).toHaveBeenCalledWith(
                expectedRequest,
                false
            );
        });

        it("should propagate errors from AngularDataService", () => {
            const inputData = {
                businessUnit: "ERROR_BU",
                casn: 99999,
            };

            const errorResponse = new Error("API Error");
            mockAngularDataService.getCaRecord.mockReturnValue(
                throwError(errorResponse)
            );

            service.getCaData(inputData).subscribe(
                () => expect(true).toBe(false),
                (error) => {
                    expect(error).toBe(errorResponse);
                }
            );

            expect(mockAngularDataService.getCaRecord).toHaveBeenCalled();
        });

        it("should handle response without body property", () => {
            const inputData = {
                businessUnit: "NO_BODY_BU",
                casn: 11111,
            };

            const mockResponse = {
                data: { caResults: { id: 3 } },
            };

            mockAngularDataService.getCaRecord.mockReturnValue(
                of(mockResponse)
            );

            service.getCaData(inputData).subscribe((result) => {
                expect(result).toBeUndefined();
            });

            expect(mockAngularDataService.getCaRecord).toHaveBeenCalled();
        });
    });
});
