import type { APIResponse } from '@playwright/test';
import { BaseApi } from '../base.api';

/**
 * PetApi — service object for the "pet-api" endpoints.
 *
 * One method per distinct request. Specs call these methods and assert on the
 * response; the URL, headers and payload live here and nowhere else.
 */
export class PetApi extends BaseApi {
  /** PUT https://jsonplaceholder.typicode.com/api/v3/pet */
  async verifyPUTApiV3PetReturns200WithTheFullPet(): Promise<APIResponse> {
    return this.send("PUT", "https://jsonplaceholder.typicode.com/api/v3/pet", {
      headers: { "Accept": "application/json", "Content-Type": "application/json", "Authorization": "Bearer " + (process.env.token ?? '') },
      data: "{\"name\":\"doggie\",\"photoUrls\":[\"https://example.com\"],\"id\":10,\"category\":{\"id\":1,\"name\":\"Dogs\"},\"tags\":[{\"id\":1,\"name\":\"Example name\"}],\"status\":\"available\"}",
    });
  }

  /** PUT https://jsonplaceholder.typicode.com/api/v3/pet */
  async rejectPUTApiV3PetWith404WhenUpdatingAPetId(): Promise<APIResponse> {
    return this.send("PUT", "https://jsonplaceholder.typicode.com/api/v3/pet", {
      headers: { "Accept": "application/json", "Content-Type": "application/json", "Authorization": "Bearer " + (process.env.token ?? '') },
      data: "{\"name\":\"doggie\",\"photoUrls\":[\"https://example.com\"],\"id\":99999999,\"category\":{\"id\":1,\"name\":\"Dogs\"},\"tags\":[{\"id\":1,\"name\":\"Example name\"}],\"status\":\"available\"}",
    });
  }

  /** PUT https://jsonplaceholder.typicode.com/api/v3/pet */
  async rejectPUTApiV3PetWith4xxWhenTheIdFieldIsANon(): Promise<APIResponse> {
    return this.send("PUT", "https://jsonplaceholder.typicode.com/api/v3/pet", {
      headers: { "Accept": "application/json", "Content-Type": "application/json", "Authorization": "Bearer " + (process.env.token ?? '') },
      data: "{\"name\":\"doggie\",\"photoUrls\":[\"https://example.com\"],\"id\":\"not-a-number\",\"category\":{\"id\":1,\"name\":\"Dogs\"},\"tags\":[{\"id\":1,\"name\":\"Example name\"}],\"status\":\"available\"}",
    });
  }

  /** DELETE https://jsonplaceholder.typicode.com/api/v3/pet */
  async return405ForPOSTApiV3PetWhenTheWrongHTTP(): Promise<APIResponse> {
    return this.send("DELETE", "https://jsonplaceholder.typicode.com/api/v3/pet", {
      headers: { "Accept": "application/json", "Content-Type": "application/json", "Authorization": "Bearer " + (process.env.token ?? '') },
    });
  }

  /** PUT https://jsonplaceholder.typicode.com/api/v3/pet?debug=true&foo=bar */
  async confirmPUTApiV3PetIgnoresAnUnknownQuery(): Promise<APIResponse> {
    return this.send("PUT", "https://jsonplaceholder.typicode.com/api/v3/pet?debug=true&foo=bar", {
      headers: { "Accept": "application/json", "Content-Type": "application/json", "Authorization": "Bearer " + (process.env.token ?? '') },
      data: "{\"name\":\"doggie\",\"photoUrls\":[\"https://example.com\"],\"id\":10,\"category\":{\"id\":1,\"name\":\"Dogs\"},\"tags\":[{\"id\":1,\"name\":\"Example name\"}],\"status\":\"available\"}",
    });
  }

  /** PUT https://jsonplaceholder.typicode.com/api/v3/pet */
  async rejectPUTApiV3PetWith4xxWhenTheRequiredName(): Promise<APIResponse> {
    return this.send("PUT", "https://jsonplaceholder.typicode.com/api/v3/pet", {
      headers: { "Accept": "application/json", "Content-Type": "application/json", "Authorization": "Bearer " + (process.env.token ?? '') },
      data: "{\"photoUrls\":[\"https://example.com\"],\"id\":10,\"category\":{\"id\":1,\"name\":\"Dogs\"},\"tags\":[{\"id\":1,\"name\":\"Example name\"}],\"status\":\"available\"}",
    });
  }

  /** PUT https://jsonplaceholder.typicode.com/api/v3/pet */
  async return400ForPUTApiV3PetWhenTheRequestBodyIs(): Promise<APIResponse> {
    return this.send("PUT", "https://jsonplaceholder.typicode.com/api/v3/pet", {
      headers: { "Accept": "application/json", "Content-Type": "application/json", "Authorization": "Bearer " + (process.env.token ?? '') },
      data: "{\"name\":\"doggie\",\"id\":10,",
    });
  }

  /** PUT https://jsonplaceholder.typicode.com/api/v3/pet */
  async rejectPUTApiV3PetWith4xxWhenNameIsANumber(): Promise<APIResponse> {
    return this.send("PUT", "https://jsonplaceholder.typicode.com/api/v3/pet", {
      headers: { "Accept": "application/json", "Content-Type": "application/json", "Authorization": "Bearer " + (process.env.token ?? '') },
      data: "{\"name\":12345,\"photoUrls\":[\"https://example.com\"],\"id\":10,\"category\":{\"id\":1,\"name\":\"Dogs\"},\"tags\":[{\"id\":1,\"name\":\"Example name\"}],\"status\":\"available\"}",
    });
  }

  /** PUT https://jsonplaceholder.typicode.com/api/v3/pet */
  async rejectPUTApiV3PetWith4xxWhenAnEmptyJSON(): Promise<APIResponse> {
    return this.send("PUT", "https://jsonplaceholder.typicode.com/api/v3/pet", {
      headers: { "Accept": "application/json", "Content-Type": "application/json", "Authorization": "Bearer " + (process.env.token ?? '') },
      data: "{}",
    });
  }

  /** PUT https://jsonplaceholder.typicode.com/api/v3/pet */
  async confirmPUTApiV3PetHandlesANegativeIdWithoutA(): Promise<APIResponse> {
    return this.send("PUT", "https://jsonplaceholder.typicode.com/api/v3/pet", {
      headers: { "Accept": "application/json", "Content-Type": "application/json", "Authorization": "Bearer " + (process.env.token ?? '') },
      data: "{\"name\":\"doggie\",\"photoUrls\":[\"https://example.com\"],\"id\":-1,\"category\":{\"id\":1,\"name\":\"Dogs\"},\"tags\":[{\"id\":1,\"name\":\"Example name\"}],\"status\":\"available\"}",
    });
  }

  /** PUT https://jsonplaceholder.typicode.com/api/v3/pet */
  async confirmPUTApiV3PetHandlesAHugeOutOfRangeId(): Promise<APIResponse> {
    return this.send("PUT", "https://jsonplaceholder.typicode.com/api/v3/pet", {
      headers: { "Accept": "application/json", "Content-Type": "application/json", "Authorization": "Bearer " + (process.env.token ?? '') },
      data: "{\"name\":\"doggie\",\"photoUrls\":[\"https://example.com\"],\"id\":99999999999,\"category\":{\"id\":1,\"name\":\"Dogs\"},\"tags\":[{\"id\":1,\"name\":\"Example name\"}],\"status\":\"available\"}",
    });
  }

  /** PUT https://jsonplaceholder.typicode.com/api/v3/pet */
  async confirmPUTApiV3PetHandlesAnEmptyStringName(): Promise<APIResponse> {
    return this.send("PUT", "https://jsonplaceholder.typicode.com/api/v3/pet", {
      headers: { "Accept": "application/json", "Content-Type": "application/json", "Authorization": "Bearer " + (process.env.token ?? '') },
      data: "{\"name\":\"\",\"photoUrls\":[\"https://example.com\"],\"id\":10,\"category\":{\"id\":1,\"name\":\"Dogs\"},\"tags\":[{\"id\":1,\"name\":\"Example name\"}],\"status\":\"available\"}",
    });
  }

  /** PUT https://jsonplaceholder.typicode.com/api/v3/pet */
  async return401Or403ForPUTApiV3PetWhenNoBearer(): Promise<APIResponse> {
    return this.send("PUT", "https://jsonplaceholder.typicode.com/api/v3/pet", {
      headers: {"Accept":"application/json","Content-Type":"application/json"},
      data: "{\"name\":\"doggie\",\"photoUrls\":[\"https://example.com\"],\"id\":10,\"category\":{\"id\":1,\"name\":\"Dogs\"},\"tags\":[{\"id\":1,\"name\":\"Example name\"}],\"status\":\"available\"}",
    });
  }
}
