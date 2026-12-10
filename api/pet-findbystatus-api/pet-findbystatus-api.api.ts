import type { APIResponse } from '@playwright/test';
import { BaseApi } from '../base.api';

/**
 * PetFindbystatusApi — service object for the "pet-findbystatus-api" endpoints.
 *
 * One method per distinct request. Specs call these methods and assert on the
 * response; the URL, headers and payload live here and nowhere else.
 */
export class PetFindbystatusApi extends BaseApi {
  /** GET https://jsonplaceholder.typicode.com/v2/pet/findByStatus?status=available */
  async verifyGETV2PetFindByStatusStatusAvailable(): Promise<APIResponse> {
    return this.send("GET", "https://jsonplaceholder.typicode.com/v2/pet/findByStatus?status=available", {
      headers: {"Accept":"application/json"},
    });
  }

  /** GET https://jsonplaceholder.typicode.com/v2/pet/findByStatus?status=pending */
  async verifyGETV2PetFindByStatusWithStatusPending(): Promise<APIResponse> {
    return this.send("GET", "https://jsonplaceholder.typicode.com/v2/pet/findByStatus?status=pending", {
      headers: {"Accept":"application/json"},
    });
  }

  /** GET https://jsonplaceholder.typicode.com/v2/pet/findByStatus?status=sold */
  async verifyGETV2PetFindByStatusWithStatusSold(): Promise<APIResponse> {
    return this.send("GET", "https://jsonplaceholder.typicode.com/v2/pet/findByStatus?status=sold", {
      headers: {"Accept":"application/json"},
    });
  }

  /** GET https://jsonplaceholder.typicode.com/v2/pet/findByStatus?status=not_a_real_status */
  async return400ForGETV2PetFindByStatusWhenThe(): Promise<APIResponse> {
    return this.send("GET", "https://jsonplaceholder.typicode.com/v2/pet/findByStatus?status=not_a_real_status", {
      headers: {"Accept":"application/json"},
    });
  }

  /** GET https://jsonplaceholder.typicode.com/v2/pet/findByStatus */
  async return400ForGETV2PetFindByStatusWhenThe2(): Promise<APIResponse> {
    return this.send("GET", "https://jsonplaceholder.typicode.com/v2/pet/findByStatus", {
      headers: {"Accept":"application/json"},
    });
  }

  /** GET https://jsonplaceholder.typicode.com/v2/pet/findByStatus?status=available&foo=bar */
  async confirmGETV2PetFindByStatusIgnoresAnUnknown(): Promise<APIResponse> {
    return this.send("GET", "https://jsonplaceholder.typicode.com/v2/pet/findByStatus?status=available&foo=bar", {
      headers: {"Accept":"application/json"},
    });
  }

  /** POST https://jsonplaceholder.typicode.com/v2/pet/findByStatus?status=available */
  async rejectPOSTV2PetFindByStatusWithA405WhenA(): Promise<APIResponse> {
    return this.send("POST", "https://jsonplaceholder.typicode.com/v2/pet/findByStatus?status=available", {
      headers: {"Accept":"application/json"},
    });
  }

  /** GET https://jsonplaceholder.typicode.com/v2/pet/findByStatus?status=available&status=pending */
  async confirmGETV2PetFindByStatusAcceptsRepeated(): Promise<APIResponse> {
    return this.send("GET", "https://jsonplaceholder.typicode.com/v2/pet/findByStatus?status=available&status=pending", {
      headers: {"Accept":"application/json"},
    });
  }

  /** GET https://jsonplaceholder.typicode.com/v2/pet/findByStatus?status=available%27%20OR%20%271%27%3D%271 */
  async confirmGETV2PetFindByStatusDoesNotReturn500(): Promise<APIResponse> {
    return this.send("GET", "https://jsonplaceholder.typicode.com/v2/pet/findByStatus?status=available%27%20OR%20%271%27%3D%271", {
      headers: {"Accept":"application/json"},
    });
  }

  /** GET https://jsonplaceholder.typicode.com/v2/pet/findByStatus?status= */
  async confirmGETV2PetFindByStatusHandlesAnEmpty(): Promise<APIResponse> {
    return this.send("GET", "https://jsonplaceholder.typicode.com/v2/pet/findByStatus?status=", {
      headers: {"Accept":"application/json"},
    });
  }
}
