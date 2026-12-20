/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/hedge_vault.json`.
 */
export type HedgeVault = {
  "address": "r2ahBQ6gbPCJ9FxBymYcXuwXi8NmenRry7SE7QR7FAt",
  "metadata": {
    "name": "hedgeVault",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "Created with Anchor"
  },
  "instructions": [
    {
      "name": "adminAccept",
      "discriminator": [
        61,
        129,
        238,
        74,
        197,
        79,
        54,
        208
      ],
      "accounts": [
        {
          "name": "pendingAdmin",
          "signer": true
        },
        {
          "name": "config",
          "writable": true
        }
      ],
      "args": []
    },
    {
      "name": "authorityTransferAccept",
      "docs": [
        "The approved wallet takes over the vault and all its escrows (remaining accounts)."
      ],
      "discriminator": [
        228,
        73,
        147,
        97,
        214,
        219,
        204,
        177
      ],
      "accounts": [
        {
          "name": "newAuthority",
          "signer": true
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "authorityTransfer",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121,
                  95,
                  116,
                  114,
                  97,
                  110,
                  115,
                  102,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              }
            ]
          }
        },
        {
          "name": "payer",
          "docs": [
            "key handed to another program cannot block the close."
          ],
          "writable": true
        },
        {
          "name": "manager",
          "docs": [
            "Every vault authority is a whitelisted manager."
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  109,
                  97,
                  110,
                  97,
                  103,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "newAuthority"
              }
            ]
          }
        }
      ],
      "args": []
    },
    {
      "name": "authorityTransferCreate",
      "docs": [
        "Asks to move the vault, and its escrows, to `new_authority`. Needs the admin's approval."
      ],
      "discriminator": [
        197,
        78,
        235,
        64,
        47,
        89,
        238,
        87
      ],
      "accounts": [
        {
          "name": "authority",
          "signer": true
        },
        {
          "name": "payer",
          "docs": [
            "Pays the rent and gets it back. Separate from `authority`, so a manager whose key leaked can",
            "pay from a fresh wallet even if the attacker made the old one unable to pay."
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "vault"
        },
        {
          "name": "authorityTransfer",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121,
                  95,
                  116,
                  114,
                  97,
                  110,
                  115,
                  102,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "newAuthority",
          "type": "pubkey"
        }
      ]
    },
    {
      "name": "configAddCandidate",
      "docs": [
        "Whitelists `authority` as a candidate: its vaults take deposits only from itself."
      ],
      "discriminator": [
        105,
        192,
        213,
        182,
        221,
        109,
        95,
        82
      ],
      "accounts": [
        {
          "name": "guardian",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "authority"
        },
        {
          "name": "manager",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  109,
                  97,
                  110,
                  97,
                  103,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "authority"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "configAddManager",
      "discriminator": [
        67,
        71,
        104,
        251,
        38,
        45,
        93,
        133
      ],
      "accounts": [
        {
          "name": "guardian",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "authority"
        },
        {
          "name": "manager",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  109,
                  97,
                  110,
                  97,
                  103,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "authority"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "configAddRescueDelegate",
      "discriminator": [
        155,
        235,
        76,
        202,
        234,
        0,
        36,
        166
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "delegateAuthority"
        },
        {
          "name": "delegate",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  100,
                  101,
                  108,
                  101,
                  103,
                  97,
                  116,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "delegateAuthority"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "expiresAt",
          "type": "i64"
        }
      ]
    },
    {
      "name": "configAuthorityTransferApprove",
      "docs": [
        "Approves the pending transfer of a vault to exactly `new_authority`."
      ],
      "discriminator": [
        38,
        125,
        147,
        98,
        118,
        237,
        162,
        167
      ],
      "accounts": [
        {
          "name": "admin",
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "authorityTransfer",
          "writable": true
        }
      ],
      "args": [
        {
          "name": "newAuthority",
          "type": "pubkey"
        }
      ]
    },
    {
      "name": "configAuthorityTransferReject",
      "discriminator": [
        62,
        200,
        158,
        248,
        195,
        30,
        211,
        81
      ],
      "accounts": [
        {
          "name": "admin",
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "authorityTransfer",
          "writable": true
        },
        {
          "name": "payer",
          "docs": [
            "key handed to another program cannot block the close."
          ],
          "writable": true
        }
      ],
      "args": []
    },
    {
      "name": "configClaimPlatformFee",
      "discriminator": [
        215,
        119,
        58,
        3,
        206,
        229,
        46,
        11
      ],
      "accounts": [
        {
          "name": "treasuryAuthority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "shareMint",
          "writable": true
        },
        {
          "name": "treasuryAuthorityShareTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "treasuryAuthority"
              },
              {
                "kind": "account",
                "path": "shareTokenProgram"
              },
              {
                "kind": "account",
                "path": "shareMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "shareTokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        }
      ],
      "args": []
    },
    {
      "name": "configInitialize",
      "discriminator": [
        129,
        48,
        207,
        45,
        143,
        130,
        95,
        127
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "programData",
          "docs": [
            "Only the program's upgrade authority may initialize, so nobody can front-run a fresh deploy."
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  12,
                  143,
                  63,
                  71,
                  126,
                  84,
                  248,
                  246,
                  46,
                  48,
                  163,
                  36,
                  107,
                  1,
                  48,
                  71,
                  249,
                  185,
                  50,
                  160,
                  90,
                  250,
                  218,
                  94,
                  145,
                  89,
                  151,
                  254,
                  214,
                  0,
                  45,
                  5
                ]
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                2,
                168,
                246,
                145,
                78,
                136,
                161,
                176,
                226,
                16,
                21,
                62,
                247,
                99,
                174,
                43,
                0,
                194,
                185,
                61,
                22,
                193,
                36,
                210,
                192,
                83,
                122,
                16,
                4,
                128,
                0,
                0
              ]
            }
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "args",
          "type": {
            "defined": {
              "name": "configInitializeArgs"
            }
          }
        }
      ]
    },
    {
      "name": "configMigrate",
      "discriminator": [
        94,
        99,
        105,
        213,
        117,
        8,
        237,
        106
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "configMigrateShareSupply",
      "discriminator": [
        231,
        52,
        142,
        242,
        126,
        175,
        76,
        109
      ],
      "accounts": [
        {
          "name": "admin",
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "shareMint"
        }
      ],
      "args": []
    },
    {
      "name": "configPause",
      "discriminator": [
        217,
        42,
        85,
        11,
        91,
        202,
        36,
        130
      ],
      "accounts": [
        {
          "name": "guardian",
          "signer": true
        },
        {
          "name": "config",
          "writable": true
        }
      ],
      "args": []
    },
    {
      "name": "configRecoverBurnedShares",
      "discriminator": [
        150,
        17,
        249,
        192,
        159,
        35,
        70,
        217
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "shareMint",
          "writable": true
        },
        {
          "name": "recipient"
        },
        {
          "name": "recipientShareTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "recipient"
              },
              {
                "kind": "account",
                "path": "shareTokenProgram"
              },
              {
                "kind": "account",
                "path": "shareMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "shareTokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "configRemoveManager",
      "discriminator": [
        196,
        241,
        135,
        246,
        141,
        94,
        248,
        7
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "manager",
          "writable": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "configRemoveRescueDelegate",
      "discriminator": [
        104,
        174,
        94,
        21,
        127,
        12,
        14,
        161
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "delegate",
          "writable": true
        }
      ],
      "args": []
    },
    {
      "name": "configUpdate",
      "discriminator": [
        80,
        37,
        109,
        136,
        82,
        135,
        89,
        241
      ],
      "accounts": [
        {
          "name": "admin",
          "signer": true
        },
        {
          "name": "config",
          "writable": true
        }
      ],
      "args": [
        {
          "name": "args",
          "type": {
            "defined": {
              "name": "configUpdateArgs"
            }
          }
        }
      ]
    },
    {
      "name": "configUpdateVaultStatus",
      "docs": [
        "The guardian may also sign, for an update that only tightens the vault."
      ],
      "discriminator": [
        130,
        144,
        108,
        171,
        172,
        243,
        127,
        99
      ],
      "accounts": [
        {
          "name": "authority",
          "docs": [
            "Config admin, or the guardian for an update that only tightens."
          ],
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        }
      ],
      "args": [
        {
          "name": "args",
          "type": {
            "defined": {
              "name": "configUpdateVaultStatusArgs"
            }
          }
        }
      ]
    },
    {
      "name": "depositRequestApprove",
      "discriminator": [
        234,
        240,
        215,
        72,
        84,
        176,
        78,
        41
      ],
      "accounts": [
        {
          "name": "authority",
          "signer": true
        },
        {
          "name": "vault"
        },
        {
          "name": "depositor"
        },
        {
          "name": "depositRequest",
          "writable": true
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "depositRequestCancel",
      "discriminator": [
        84,
        4,
        96,
        197,
        138,
        180,
        185,
        16
      ],
      "accounts": [
        {
          "name": "depositor",
          "writable": true,
          "signer": true
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "depositRequest",
          "writable": true
        },
        {
          "name": "depositMint"
        },
        {
          "name": "depositorTokenAccount",
          "docs": [
            "Recreated when the depositor closed it while the request was pending; they sign here, so",
            "they pay for it themselves."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "depositor"
              },
              {
                "kind": "account",
                "path": "depositMintTokenProgram"
              },
              {
                "kind": "account",
                "path": "depositMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "depositEscrow",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  100,
                  101,
                  112,
                  111,
                  115,
                  105,
                  116,
                  95,
                  101,
                  115,
                  99,
                  114,
                  111,
                  119
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              }
            ]
          }
        },
        {
          "name": "depositMintTokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "depositRequestCreate",
      "discriminator": [
        175,
        29,
        37,
        184,
        7,
        77,
        15,
        238
      ],
      "accounts": [
        {
          "name": "depositor",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "depositRequest",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  100,
                  101,
                  112,
                  111,
                  115,
                  105,
                  116,
                  95,
                  114,
                  101,
                  113,
                  117,
                  101,
                  115,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "depositor"
              }
            ]
          }
        },
        {
          "name": "depositMint"
        },
        {
          "name": "shareMint"
        },
        {
          "name": "depositorTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "depositor"
              },
              {
                "kind": "account",
                "path": "depositMintTokenProgram"
              },
              {
                "kind": "account",
                "path": "depositMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "depositEscrow",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  100,
                  101,
                  112,
                  111,
                  115,
                  105,
                  116,
                  95,
                  101,
                  115,
                  99,
                  114,
                  111,
                  119
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "depositMintTokenProgram"
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "depositRequestReject",
      "discriminator": [
        113,
        13,
        54,
        175,
        88,
        232,
        135,
        39
      ],
      "accounts": [
        {
          "name": "rejecter",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "depositor",
          "writable": true
        },
        {
          "name": "depositRequest",
          "writable": true
        },
        {
          "name": "depositMint"
        },
        {
          "name": "depositorTokenAccount",
          "docs": [
            "out the associated token address so the constraint checks it and clients still derive it."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "depositor"
              },
              {
                "kind": "account",
                "path": "depositMintTokenProgram"
              },
              {
                "kind": "account",
                "path": "depositMint"
              }
            ],
            "program": {
              "kind": "account",
              "path": "associatedTokenProgram"
            }
          }
        },
        {
          "name": "depositEscrow",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  100,
                  101,
                  112,
                  111,
                  115,
                  105,
                  116,
                  95,
                  101,
                  115,
                  99,
                  114,
                  111,
                  119
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              }
            ]
          }
        },
        {
          "name": "depositMintTokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "depositRequestResolve",
      "discriminator": [
        142,
        130,
        96,
        79,
        107,
        196,
        216,
        176
      ],
      "accounts": [
        {
          "name": "resolver",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "depositor",
          "writable": true
        },
        {
          "name": "depositRequest",
          "writable": true
        },
        {
          "name": "depositMint"
        },
        {
          "name": "shareMint",
          "writable": true
        },
        {
          "name": "depositorShareTokenAccount",
          "docs": [
            "out the associated token address so the constraint checks it and clients still derive it."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "depositor"
              },
              {
                "kind": "account",
                "path": "shareTokenProgram"
              },
              {
                "kind": "account",
                "path": "shareMint"
              }
            ],
            "program": {
              "kind": "account",
              "path": "associatedTokenProgram"
            }
          }
        },
        {
          "name": "vaultTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "depositMintTokenProgram"
              },
              {
                "kind": "account",
                "path": "depositMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "depositEscrow",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  100,
                  101,
                  112,
                  111,
                  115,
                  105,
                  116,
                  95,
                  101,
                  115,
                  99,
                  114,
                  111,
                  119
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              }
            ]
          }
        },
        {
          "name": "depositMintTokenProgram"
        },
        {
          "name": "shareTokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "escrowClose",
      "discriminator": [
        235,
        96,
        55,
        230,
        145,
        229,
        209,
        206
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "parent",
          "writable": true
        },
        {
          "name": "child",
          "writable": true
        },
        {
          "name": "depositMint"
        },
        {
          "name": "childTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "child"
              },
              {
                "kind": "account",
                "path": "depositMintTokenProgram"
              },
              {
                "kind": "account",
                "path": "depositMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "usdcTokenAccount",
          "writable": true,
          "optional": true
        },
        {
          "name": "depositMintTokenProgram"
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        }
      ],
      "args": []
    },
    {
      "name": "escrowCreate",
      "discriminator": [
        228,
        151,
        91,
        197,
        161,
        255,
        60,
        247
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "writable": true
        },
        {
          "name": "parent",
          "writable": true
        },
        {
          "name": "child",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "config"
              }
            ]
          }
        },
        {
          "name": "depositMint"
        },
        {
          "name": "childTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "child"
              },
              {
                "kind": "account",
                "path": "depositMintTokenProgram"
              },
              {
                "kind": "account",
                "path": "depositMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "depositMintTokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        }
      ],
      "args": [
        {
          "name": "args",
          "type": {
            "defined": {
              "name": "escrowCreateArgs"
            }
          }
        }
      ]
    },
    {
      "name": "escrowTransfer",
      "discriminator": [
        72,
        48,
        237,
        237,
        173,
        74,
        46,
        254
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "parent"
        },
        {
          "name": "source",
          "docs": [
            "The parent or one of its escrows."
          ]
        },
        {
          "name": "destination",
          "docs": [
            "The parent or one of its escrows."
          ]
        },
        {
          "name": "mint",
          "docs": [
            "The deposit mint, or any mint both ends track with a Jupiter strategy."
          ]
        },
        {
          "name": "sourceTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "source"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "destinationTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "destination"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "sourceStrategy",
          "docs": [
            "The source's Jupiter strategy for `mint`, required unless `mint` is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "destinationStrategy",
          "docs": [
            "The destination's Jupiter strategy for `mint`, required unless `mint` is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate of the parent rather than its authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "jupiterInitializeStrategy",
      "discriminator": [
        29,
        99,
        0,
        109,
        134,
        205,
        250,
        223
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "strategy",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  114,
                  97,
                  116,
                  101,
                  103,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "destinationMint"
              }
            ]
          }
        },
        {
          "name": "destinationMint"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": []
    },
    {
      "name": "jupiterSwapViaAuthority",
      "discriminator": [
        165,
        8,
        104,
        164,
        74,
        239,
        43,
        126
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "sourceStrategy",
          "docs": [
            "Jupiter strategy tracking the source mint, required when neither mint is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "sourceMint"
        },
        {
          "name": "destinationMint"
        },
        {
          "name": "vaultSourceTokenAccount",
          "docs": [
            "Pinned to the vault's ATA so the deposit and share escrows can never be the source."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "sourceTokenProgram"
              },
              {
                "kind": "account",
                "path": "sourceMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultDestinationTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "destinationTokenProgram"
              },
              {
                "kind": "account",
                "path": "destinationMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "swapAuthority",
          "docs": [
            "Never initialized, so it stays a System account without data, which is what lets a venue",
            "move SOL out of it."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  119,
                  97,
                  112,
                  95,
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              }
            ]
          }
        },
        {
          "name": "swapSourceTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "swapAuthority"
              },
              {
                "kind": "account",
                "path": "sourceTokenProgram"
              },
              {
                "kind": "account",
                "path": "sourceMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "swapDestinationTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "swapAuthority"
              },
              {
                "kind": "account",
                "path": "destinationTokenProgram"
              },
              {
                "kind": "account",
                "path": "destinationMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "sourceTokenProgram"
        },
        {
          "name": "destinationTokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "eventAuthority",
          "address": "D8cy77BBepLMngZx6ZukaTff5hCt1HrWyKk3Hnd9oitf"
        },
        {
          "name": "jupiterProgram",
          "address": "JUP6LkbZbjS1jKKwapdHNy74zcZ3tLUZoi5QNyVTaV4"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "swapData",
          "type": "bytes"
        },
        {
          "name": "amount",
          "type": "u64"
        },
        {
          "name": "slippageBps",
          "type": "u16"
        }
      ]
    },
    {
      "name": "kaminoBorrow",
      "discriminator": [
        15,
        44,
        2,
        75,
        203,
        175,
        98,
        202
      ],
      "accounts": [
        {
          "name": "authority",
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "mintStrategy",
          "docs": [
            "Jupiter strategy tracking the reserve mint, `None` only when it is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "obligation",
          "writable": true
        },
        {
          "name": "lendingMarket"
        },
        {
          "name": "lendingMarketAuthority"
        },
        {
          "name": "reserve",
          "writable": true
        },
        {
          "name": "reserveLiquidityMint",
          "docs": [
            "validated against reserve in klend program"
          ]
        },
        {
          "name": "reserveLiquiditySupply",
          "writable": true
        },
        {
          "name": "reserveFeeReceiver",
          "writable": true
        },
        {
          "name": "vaultTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "reserveLiquidityMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "obligationFarmUserState",
          "writable": true,
          "optional": true
        },
        {
          "name": "reserveFarmState",
          "writable": true,
          "optional": true
        },
        {
          "name": "instructionSysvar",
          "address": "Sysvar1nstructions1111111111111111111111111"
        },
        {
          "name": "klendProgram",
          "address": "KLend2g3cP87fffoy8q1mQqGKjrxjC8boSyAYavgmjD"
        },
        {
          "name": "farmsProgram",
          "address": "FarmsPZpWu9i7Kky8tPN37rs2TpmMrAZrC7S7vJa91Hr"
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "kaminoCancelWithdraw",
      "discriminator": [
        147,
        172,
        58,
        143,
        198,
        252,
        16,
        122
      ],
      "accounts": [
        {
          "name": "authority",
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "obligation",
          "writable": true
        },
        {
          "name": "lendingMarket"
        },
        {
          "name": "lendingMarketAuthority"
        },
        {
          "name": "reserve",
          "writable": true
        },
        {
          "name": "reserveCollateralMint"
        },
        {
          "name": "reserveCollateralSupply",
          "writable": true
        },
        {
          "name": "vaultCollateralAccount",
          "docs": [
            "Holds the cTokens between the queue and the obligation, empty again by the end."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "collateralTokenProgram"
              },
              {
                "kind": "account",
                "path": "reserveCollateralMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "queueAuthority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  107,
                  97,
                  109,
                  105,
                  110,
                  111,
                  95,
                  113,
                  117,
                  101,
                  117,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              }
            ]
          }
        },
        {
          "name": "queueCollateralAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "queueAuthority"
              },
              {
                "kind": "account",
                "path": "collateralTokenProgram"
              },
              {
                "kind": "account",
                "path": "reserveCollateralMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "withdrawTicket",
          "writable": true
        },
        {
          "name": "ownerQueuedCollateralVault",
          "writable": true
        },
        {
          "name": "obligationFarmUserState",
          "writable": true,
          "optional": true
        },
        {
          "name": "reserveFarmState",
          "writable": true,
          "optional": true
        },
        {
          "name": "instructionSysvar",
          "address": "Sysvar1nstructions1111111111111111111111111"
        },
        {
          "name": "klendProgram",
          "address": "KLend2g3cP87fffoy8q1mQqGKjrxjC8boSyAYavgmjD"
        },
        {
          "name": "farmsProgram",
          "address": "FarmsPZpWu9i7Kky8tPN37rs2TpmMrAZrC7S7vJa91Hr"
        },
        {
          "name": "collateralTokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "ticketSequenceNumber",
          "type": "u64"
        },
        {
          "name": "collateralAmount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "kaminoClaimReward",
      "discriminator": [
        183,
        253,
        216,
        197,
        51,
        105,
        224,
        224
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "obligation"
        },
        {
          "name": "userState",
          "writable": true
        },
        {
          "name": "farmState",
          "writable": true
        },
        {
          "name": "globalConfig"
        },
        {
          "name": "rewardMint"
        },
        {
          "name": "vaultRewardTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "rewardMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "rewardsVault",
          "writable": true
        },
        {
          "name": "rewardsTreasuryVault",
          "writable": true
        },
        {
          "name": "farmVaultsAuthority"
        },
        {
          "name": "scopePrices",
          "optional": true
        },
        {
          "name": "farmsProgram",
          "address": "FarmsPZpWu9i7Kky8tPN37rs2TpmMrAZrC7S7vJa91Hr"
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "rewardIndex",
          "type": "u64"
        }
      ]
    },
    {
      "name": "kaminoDeposit",
      "discriminator": [
        237,
        8,
        188,
        187,
        115,
        99,
        49,
        85
      ],
      "accounts": [
        {
          "name": "authority",
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "mintStrategy",
          "docs": [
            "Jupiter strategy tracking the reserve mint, `None` only when it is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "obligation",
          "writable": true
        },
        {
          "name": "lendingMarket"
        },
        {
          "name": "lendingMarketAuthority"
        },
        {
          "name": "reserve",
          "writable": true
        },
        {
          "name": "reserveLiquidityMint",
          "docs": [
            "validated against reserve in klend program"
          ]
        },
        {
          "name": "reserveLiquiditySupply",
          "writable": true
        },
        {
          "name": "reserveCollateralMint",
          "writable": true
        },
        {
          "name": "reserveCollateralSupply",
          "writable": true
        },
        {
          "name": "vaultTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "liquidityTokenProgram"
              },
              {
                "kind": "account",
                "path": "reserveLiquidityMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "obligationFarmUserState",
          "writable": true,
          "optional": true
        },
        {
          "name": "reserveFarmState",
          "writable": true,
          "optional": true
        },
        {
          "name": "instructionSysvar",
          "address": "Sysvar1nstructions1111111111111111111111111"
        },
        {
          "name": "klendProgram",
          "address": "KLend2g3cP87fffoy8q1mQqGKjrxjC8boSyAYavgmjD"
        },
        {
          "name": "farmsProgram",
          "address": "FarmsPZpWu9i7Kky8tPN37rs2TpmMrAZrC7S7vJa91Hr"
        },
        {
          "name": "collateralTokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "liquidityTokenProgram"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "kaminoEnqueueWithdraw",
      "discriminator": [
        205,
        58,
        123,
        211,
        37,
        221,
        215,
        228
      ],
      "accounts": [
        {
          "name": "authority",
          "docs": [
            "Lends the queue authority the rent klend takes for the ticket, refunded to the vault",
            "authority by [crate::KaminoQueueSweep] once the ticket closes."
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "mintStrategy",
          "docs": [
            "Jupiter strategy tracking the reserve mint, `None` only when it is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "obligation",
          "writable": true
        },
        {
          "name": "lendingMarket"
        },
        {
          "name": "lendingMarketAuthority"
        },
        {
          "name": "reserve",
          "writable": true
        },
        {
          "name": "reserveLiquidityMint",
          "docs": [
            "validated against reserve in klend program"
          ]
        },
        {
          "name": "reserveCollateralMint"
        },
        {
          "name": "reserveCollateralSupply",
          "writable": true
        },
        {
          "name": "vaultCollateralAccount",
          "docs": [
            "Holds the cTokens between the obligation and the queue, empty again by the end."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "collateralTokenProgram"
              },
              {
                "kind": "account",
                "path": "reserveCollateralMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "queueAuthority",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  107,
                  97,
                  109,
                  105,
                  110,
                  111,
                  95,
                  113,
                  117,
                  101,
                  117,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              }
            ]
          }
        },
        {
          "name": "queueCollateralAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "queueAuthority"
              },
              {
                "kind": "account",
                "path": "collateralTokenProgram"
              },
              {
                "kind": "account",
                "path": "reserveCollateralMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "queueTokenAccount",
          "docs": [
            "Where klend pays the ticket out, recorded in it."
          ],
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "queueAuthority"
              },
              {
                "kind": "account",
                "path": "liquidityTokenProgram"
              },
              {
                "kind": "account",
                "path": "reserveLiquidityMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "withdrawTicket",
          "writable": true
        },
        {
          "name": "ownerQueuedCollateralVault",
          "docs": [
            "first enqueue and validated in klend program"
          ],
          "writable": true
        },
        {
          "name": "obligationFarmUserState",
          "writable": true,
          "optional": true
        },
        {
          "name": "reserveFarmState",
          "writable": true,
          "optional": true
        },
        {
          "name": "instructionSysvar",
          "address": "Sysvar1nstructions1111111111111111111111111"
        },
        {
          "name": "klendProgram",
          "address": "KLend2g3cP87fffoy8q1mQqGKjrxjC8boSyAYavgmjD"
        },
        {
          "name": "farmsProgram",
          "address": "FarmsPZpWu9i7Kky8tPN37rs2TpmMrAZrC7S7vJa91Hr"
        },
        {
          "name": "collateralTokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "liquidityTokenProgram"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "collateralAmount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "kaminoInitializeStrategy",
      "discriminator": [
        127,
        233,
        246,
        255,
        162,
        214,
        100,
        61
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "strategy",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  114,
                  97,
                  116,
                  101,
                  103,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "obligation"
              }
            ]
          }
        },
        {
          "name": "obligation",
          "writable": true
        },
        {
          "name": "lendingMarket"
        },
        {
          "name": "userMetadata",
          "writable": true
        },
        {
          "name": "klendProgram",
          "address": "KLend2g3cP87fffoy8q1mQqGKjrxjC8boSyAYavgmjD"
        },
        {
          "name": "rent",
          "address": "SysvarRent111111111111111111111111111111111"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": []
    },
    {
      "name": "kaminoQueueSweep",
      "discriminator": [
        88,
        237,
        22,
        42,
        23,
        73,
        72,
        20
      ],
      "accounts": [
        {
          "name": "sweeper",
          "writable": true,
          "signer": true
        },
        {
          "name": "vault"
        },
        {
          "name": "rentReceiver",
          "writable": true
        },
        {
          "name": "queueAuthority",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  107,
                  97,
                  109,
                  105,
                  110,
                  111,
                  95,
                  113,
                  117,
                  101,
                  117,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              }
            ]
          }
        },
        {
          "name": "mint"
        },
        {
          "name": "queueTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "queueAuthority"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultTokenAccount",
          "docs": [
            "Opened if the vault closed its account for the mint while the ticket waited."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "kaminoRepay",
      "discriminator": [
        187,
        91,
        81,
        119,
        190,
        186,
        135,
        181
      ],
      "accounts": [
        {
          "name": "authority",
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "obligation",
          "writable": true
        },
        {
          "name": "lendingMarket"
        },
        {
          "name": "lendingMarketAuthority"
        },
        {
          "name": "reserve",
          "writable": true
        },
        {
          "name": "reserveLiquidityMint",
          "docs": [
            "validated against reserve in klend program"
          ]
        },
        {
          "name": "reserveLiquiditySupply",
          "writable": true
        },
        {
          "name": "vaultTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "reserveLiquidityMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "obligationFarmUserState",
          "writable": true,
          "optional": true
        },
        {
          "name": "reserveFarmState",
          "writable": true,
          "optional": true
        },
        {
          "name": "instructionSysvar",
          "address": "Sysvar1nstructions1111111111111111111111111"
        },
        {
          "name": "klendProgram",
          "address": "KLend2g3cP87fffoy8q1mQqGKjrxjC8boSyAYavgmjD"
        },
        {
          "name": "farmsProgram",
          "address": "FarmsPZpWu9i7Kky8tPN37rs2TpmMrAZrC7S7vJa91Hr"
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "kaminoWithdraw",
      "discriminator": [
        199,
        101,
        41,
        45,
        213,
        98,
        224,
        200
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "mintStrategy",
          "docs": [
            "Jupiter strategy tracking the reserve mint, `None` only when it is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "obligation",
          "writable": true
        },
        {
          "name": "lendingMarket"
        },
        {
          "name": "lendingMarketAuthority"
        },
        {
          "name": "reserve",
          "writable": true
        },
        {
          "name": "reserveLiquidityMint",
          "docs": [
            "validated against reserve in klend program"
          ]
        },
        {
          "name": "reserveLiquiditySupply",
          "writable": true
        },
        {
          "name": "reserveCollateralMint",
          "writable": true
        },
        {
          "name": "reserveCollateralSupply",
          "writable": true
        },
        {
          "name": "vaultTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "liquidityTokenProgram"
              },
              {
                "kind": "account",
                "path": "reserveLiquidityMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "obligationFarmUserState",
          "writable": true,
          "optional": true
        },
        {
          "name": "reserveFarmState",
          "writable": true,
          "optional": true
        },
        {
          "name": "instructionSysvar",
          "address": "Sysvar1nstructions1111111111111111111111111"
        },
        {
          "name": "klendProgram",
          "address": "KLend2g3cP87fffoy8q1mQqGKjrxjC8boSyAYavgmjD"
        },
        {
          "name": "farmsProgram",
          "address": "FarmsPZpWu9i7Kky8tPN37rs2TpmMrAZrC7S7vJa91Hr"
        },
        {
          "name": "collateralTokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "liquidityTokenProgram"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "collateralAmount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "managerPromote",
      "docs": [
        "Graduates a candidate. Its vaults stay in selection until the manager calls `vault_go_live`."
      ],
      "discriminator": [
        174,
        88,
        7,
        169,
        181,
        203,
        153,
        246
      ],
      "accounts": [
        {
          "name": "guardian",
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "manager",
          "writable": true
        }
      ],
      "args": []
    },
    {
      "name": "meteoraDlmmAddLiquidity",
      "discriminator": [
        214,
        108,
        176,
        68,
        92,
        135,
        32,
        35
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "strategyX",
          "docs": [
            "Jupiter strategy tracking token X, `None` only when token X is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "strategyY",
          "docs": [
            "Jupiter strategy tracking token Y, `None` only when token Y is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "vaultTokenX",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenXProgram"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultTokenY",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenYProgram"
              },
              {
                "kind": "account",
                "path": "tokenYMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "position",
          "writable": true
        },
        {
          "name": "lbPair",
          "writable": true
        },
        {
          "name": "binArrayBitmapExtension",
          "writable": true,
          "optional": true
        },
        {
          "name": "reserveX",
          "writable": true
        },
        {
          "name": "reserveY",
          "writable": true
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "tokenYMint"
        },
        {
          "name": "tokenXProgram"
        },
        {
          "name": "tokenYProgram"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProgram",
          "address": "LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "params",
          "type": {
            "defined": {
              "name": "meteoraDlmmAddLiquidityParams"
            }
          }
        }
      ]
    },
    {
      "name": "meteoraDlmmCancelLimitOrder",
      "discriminator": [
        101,
        24,
        125,
        166,
        221,
        144,
        223,
        199
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "strategyX",
          "docs": [
            "Jupiter strategy tracking token X, `None` only when token X is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "strategyY",
          "docs": [
            "Jupiter strategy tracking token Y, `None` only when token Y is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "vaultTokenX",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenXProgram"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultTokenY",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenYProgram"
              },
              {
                "kind": "account",
                "path": "tokenYMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "limitOrder",
          "writable": true
        },
        {
          "name": "lbPair",
          "writable": true
        },
        {
          "name": "binArrayBitmapExtension",
          "writable": true,
          "optional": true
        },
        {
          "name": "reserveX",
          "writable": true
        },
        {
          "name": "reserveY",
          "writable": true
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "tokenYMint"
        },
        {
          "name": "tokenXProgram"
        },
        {
          "name": "tokenYProgram"
        },
        {
          "name": "memoProgram"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProgram",
          "address": "LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "bins",
          "type": {
            "vec": "i32"
          }
        },
        {
          "name": "remainingAccountsInfo",
          "type": {
            "defined": {
              "name": "remainingAccountsInfo"
            }
          }
        }
      ]
    },
    {
      "name": "meteoraDlmmClaimFee",
      "discriminator": [
        78,
        116,
        98,
        78,
        50,
        82,
        72,
        37
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "strategyX",
          "docs": [
            "Jupiter strategy tracking token X, `None` only when token X is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "strategyY",
          "docs": [
            "Jupiter strategy tracking token Y, `None` only when token Y is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "vaultTokenX",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenXProgram"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultTokenY",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenYProgram"
              },
              {
                "kind": "account",
                "path": "tokenYMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "position",
          "writable": true
        },
        {
          "name": "lbPair",
          "writable": true
        },
        {
          "name": "reserveX",
          "writable": true
        },
        {
          "name": "reserveY",
          "writable": true
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "tokenYMint"
        },
        {
          "name": "tokenXProgram"
        },
        {
          "name": "tokenYProgram"
        },
        {
          "name": "memoProgram"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProgram",
          "address": "LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "remainingAccountsInfo",
          "type": {
            "defined": {
              "name": "remainingAccountsInfo"
            }
          }
        }
      ]
    },
    {
      "name": "meteoraDlmmClaimFeeRange",
      "discriminator": [
        216,
        145,
        196,
        142,
        84,
        129,
        191,
        64
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "strategyX",
          "docs": [
            "Jupiter strategy tracking token X, `None` only when token X is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "strategyY",
          "docs": [
            "Jupiter strategy tracking token Y, `None` only when token Y is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "vaultTokenX",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenXProgram"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultTokenY",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenYProgram"
              },
              {
                "kind": "account",
                "path": "tokenYMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "position",
          "writable": true
        },
        {
          "name": "lbPair",
          "writable": true
        },
        {
          "name": "reserveX",
          "writable": true
        },
        {
          "name": "reserveY",
          "writable": true
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "tokenYMint"
        },
        {
          "name": "tokenXProgram"
        },
        {
          "name": "tokenYProgram"
        },
        {
          "name": "memoProgram"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProgram",
          "address": "LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "remainingAccountsInfo",
          "type": {
            "defined": {
              "name": "remainingAccountsInfo"
            }
          }
        },
        {
          "name": "fromBinId",
          "type": "i32"
        },
        {
          "name": "toBinId",
          "type": "i32"
        }
      ]
    },
    {
      "name": "meteoraDlmmExtendPosition",
      "discriminator": [
        248,
        78,
        177,
        214,
        128,
        140,
        184,
        69
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  114,
                  97,
                  116,
                  101,
                  103,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "position"
              }
            ]
          }
        },
        {
          "name": "strategyX",
          "docs": [
            "Jupiter strategy tracking token X, `None` only when token X is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "strategyY",
          "docs": [
            "Jupiter strategy tracking token Y, `None` only when token Y is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "position",
          "writable": true
        },
        {
          "name": "lbPair",
          "docs": [
            "Checked against PositionV2 and by Meteora's CPI, read for the pair mints."
          ]
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "dlmmProgram",
          "address": "LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "binsToAdd",
          "type": "u16"
        }
      ]
    },
    {
      "name": "meteoraDlmmInitializePosition",
      "discriminator": [
        223,
        94,
        215,
        96,
        175,
        181,
        195,
        204
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "strategy",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  114,
                  97,
                  116,
                  101,
                  103,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "position"
              }
            ]
          }
        },
        {
          "name": "strategyX",
          "docs": [
            "Jupiter strategy tracking token X, `None` only when token X is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "strategyY",
          "docs": [
            "Jupiter strategy tracking token Y, `None` only when token Y is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "position",
          "writable": true,
          "signer": true
        },
        {
          "name": "lbPair",
          "docs": [
            "Meteora DLMM Lb Pair, read for the pair mints and validated in dlmm program"
          ],
          "writable": true
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "dlmmProgram"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "lowerBinId",
          "type": "i32"
        },
        {
          "name": "upperBinId",
          "type": "i32"
        }
      ]
    },
    {
      "name": "meteoraDlmmPlaceLimitOrder",
      "discriminator": [
        56,
        172,
        97,
        79,
        33,
        207,
        197,
        239
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "strategy",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  114,
                  97,
                  116,
                  101,
                  103,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "limitOrder"
              }
            ]
          }
        },
        {
          "name": "strategyX",
          "docs": [
            "Jupiter strategy tracking token X, `None` only when token X is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "strategyY",
          "docs": [
            "Jupiter strategy tracking token Y, `None` only when token Y is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "vaultToken",
          "docs": [
            "Token the order sells, token X for an ask and token Y for a bid."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "tokenMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "limitOrder",
          "writable": true,
          "signer": true
        },
        {
          "name": "lbPair",
          "docs": [
            "Meteora DLMM Lb Pair, read for the pair mints and validated in dlmm program"
          ],
          "writable": true
        },
        {
          "name": "binArrayBitmapExtension",
          "writable": true,
          "optional": true
        },
        {
          "name": "reserve",
          "writable": true
        },
        {
          "name": "tokenMint"
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProgram",
          "address": "LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "params",
          "type": {
            "defined": {
              "name": "placeLimitOrderParams"
            }
          }
        },
        {
          "name": "remainingAccountsInfo",
          "type": {
            "defined": {
              "name": "remainingAccountsInfo"
            }
          }
        }
      ]
    },
    {
      "name": "meteoraDlmmProAddLiquidity",
      "discriminator": [
        203,
        57,
        237,
        25,
        11,
        182,
        240,
        52
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  114,
                  97,
                  116,
                  101,
                  103,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "position"
              }
            ]
          }
        },
        {
          "name": "strategyX",
          "docs": [
            "Jupiter strategy tracking token X, `None` only when token X is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "strategyY",
          "docs": [
            "Jupiter strategy tracking token Y, `None` only when token Y is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "vaultTokenX",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenXProgram"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultTokenY",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenYProgram"
              },
              {
                "kind": "account",
                "path": "tokenYMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "pool",
          "writable": true
        },
        {
          "name": "poolAuthority"
        },
        {
          "name": "position",
          "writable": true
        },
        {
          "name": "nftAccount"
        },
        {
          "name": "tickArrayBitmapExtension",
          "writable": true,
          "optional": true
        },
        {
          "name": "reserveX",
          "writable": true
        },
        {
          "name": "reserveY",
          "writable": true
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "tokenYMint"
        },
        {
          "name": "tokenXProgram"
        },
        {
          "name": "tokenYProgram"
        },
        {
          "name": "memoProgram"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProProgram",
          "address": "dPro1D5wiqnGMH8vMDG23jh35btTHoWdyqXjqkqxe8n"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "parameters",
          "type": {
            "defined": {
              "name": "addLiquidityByWeightParameters"
            }
          }
        },
        {
          "name": "remainingAccountsInfo",
          "type": {
            "defined": {
              "name": "dlmmProRemainingAccounts"
            }
          }
        }
      ]
    },
    {
      "name": "meteoraDlmmProAddLiquidityImbalance",
      "docs": [
        "Deposits into one slot of a position from the vault's balances, capped and slippage-checked."
      ],
      "discriminator": [
        97,
        60,
        154,
        101,
        24,
        106,
        215,
        99
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  114,
                  97,
                  116,
                  101,
                  103,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "position"
              }
            ]
          }
        },
        {
          "name": "strategyX",
          "docs": [
            "Jupiter strategy tracking token X, `None` only when token X is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "strategyY",
          "docs": [
            "Jupiter strategy tracking token Y, `None` only when token Y is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "vaultTokenX",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenXProgram"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultTokenY",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenYProgram"
              },
              {
                "kind": "account",
                "path": "tokenYMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "pool",
          "writable": true
        },
        {
          "name": "poolAuthority"
        },
        {
          "name": "position",
          "writable": true
        },
        {
          "name": "nftAccount"
        },
        {
          "name": "tickArrayBitmapExtension",
          "writable": true,
          "optional": true
        },
        {
          "name": "reserveX",
          "writable": true
        },
        {
          "name": "reserveY",
          "writable": true
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "tokenYMint"
        },
        {
          "name": "tokenXProgram"
        },
        {
          "name": "tokenYProgram"
        },
        {
          "name": "memoProgram"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProProgram",
          "address": "dPro1D5wiqnGMH8vMDG23jh35btTHoWdyqXjqkqxe8n"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "parameters",
          "type": {
            "defined": {
              "name": "addLiquidityImbalanceParameters"
            }
          }
        },
        {
          "name": "remainingAccountsInfo",
          "type": {
            "defined": {
              "name": "dlmmProRemainingAccounts"
            }
          }
        }
      ]
    },
    {
      "name": "meteoraDlmmProCancelLimitOrder",
      "discriminator": [
        69,
        136,
        12,
        228,
        60,
        188,
        53,
        85
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  114,
                  97,
                  116,
                  101,
                  103,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "limitOrder"
              }
            ]
          }
        },
        {
          "name": "strategyX",
          "docs": [
            "Jupiter strategy tracking token X, `None` only when token X is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "strategyY",
          "docs": [
            "Jupiter strategy tracking token Y, `None` only when token Y is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "vaultTokenX",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenXProgram"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultTokenY",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenYProgram"
              },
              {
                "kind": "account",
                "path": "tokenYMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "pool",
          "writable": true
        },
        {
          "name": "poolAuthority"
        },
        {
          "name": "tickArrayBitmapExtension",
          "writable": true,
          "optional": true
        },
        {
          "name": "reserveX",
          "writable": true
        },
        {
          "name": "reserveY",
          "writable": true
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "tokenYMint"
        },
        {
          "name": "limitOrder",
          "writable": true
        },
        {
          "name": "nftAccount"
        },
        {
          "name": "tokenXProgram"
        },
        {
          "name": "tokenYProgram"
        },
        {
          "name": "memoProgram"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProProgram",
          "address": "dPro1D5wiqnGMH8vMDG23jh35btTHoWdyqXjqkqxe8n"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "parameters",
          "type": {
            "defined": {
              "name": "cancelLimitOrderParameters"
            }
          }
        },
        {
          "name": "remainingAccountsInfo",
          "type": {
            "defined": {
              "name": "dlmmProRemainingAccounts"
            }
          }
        }
      ]
    },
    {
      "name": "meteoraDlmmProClaimFee",
      "discriminator": [
        252,
        206,
        75,
        112,
        180,
        194,
        209,
        44
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  114,
                  97,
                  116,
                  101,
                  103,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "position"
              }
            ]
          }
        },
        {
          "name": "strategyX",
          "docs": [
            "Jupiter strategy tracking token X, `None` only when token X is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "strategyY",
          "docs": [
            "Jupiter strategy tracking token Y, `None` only when token Y is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "vaultTokenX",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenXProgram"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultTokenY",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenYProgram"
              },
              {
                "kind": "account",
                "path": "tokenYMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "pool",
          "writable": true
        },
        {
          "name": "poolAuthority"
        },
        {
          "name": "position",
          "writable": true
        },
        {
          "name": "nftAccount"
        },
        {
          "name": "tickArrayBitmapExtension",
          "writable": true,
          "optional": true
        },
        {
          "name": "reserveX",
          "writable": true
        },
        {
          "name": "reserveY",
          "writable": true
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "tokenYMint"
        },
        {
          "name": "tokenXProgram"
        },
        {
          "name": "tokenYProgram"
        },
        {
          "name": "memoProgram"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProProgram",
          "address": "dPro1D5wiqnGMH8vMDG23jh35btTHoWdyqXjqkqxe8n"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "minAmountX",
          "type": "u64"
        },
        {
          "name": "minAmountY",
          "type": "u64"
        },
        {
          "name": "remainingAccountsInfo",
          "type": {
            "defined": {
              "name": "dlmmProRemainingAccounts"
            }
          }
        }
      ]
    },
    {
      "name": "meteoraDlmmProClaimReward",
      "docs": [
        "Claims one reward slot of a liquidity-mining pool position into the vault."
      ],
      "discriminator": [
        128,
        131,
        253,
        244,
        148,
        81,
        179,
        178
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  114,
                  97,
                  116,
                  101,
                  103,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "position"
              }
            ]
          }
        },
        {
          "name": "pool"
        },
        {
          "name": "poolAuthority"
        },
        {
          "name": "position",
          "writable": true
        },
        {
          "name": "nftAccount"
        },
        {
          "name": "rewardVault",
          "writable": true
        },
        {
          "name": "rewardMint"
        },
        {
          "name": "vaultRewardToken",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "rewardMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "memoProgram"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProProgram",
          "address": "dPro1D5wiqnGMH8vMDG23jh35btTHoWdyqXjqkqxe8n"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "rewardIndex",
          "type": "u8"
        },
        {
          "name": "minAmount",
          "type": "u64"
        },
        {
          "name": "remainingAccountsInfo",
          "type": {
            "defined": {
              "name": "dlmmProRemainingAccounts"
            }
          }
        }
      ]
    },
    {
      "name": "meteoraDlmmProClose",
      "docs": [
        "Closes an empty DLMM Pro position or limit order and its strategy record."
      ],
      "discriminator": [
        171,
        191,
        247,
        71,
        195,
        130,
        145,
        57
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "strategy",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  114,
                  97,
                  116,
                  101,
                  103,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "target"
              }
            ]
          }
        },
        {
          "name": "pool"
        },
        {
          "name": "poolAuthority"
        },
        {
          "name": "target",
          "writable": true
        },
        {
          "name": "nftMint",
          "writable": true
        },
        {
          "name": "nftAccount",
          "writable": true
        },
        {
          "name": "tokenProgram",
          "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProProgram",
          "address": "dPro1D5wiqnGMH8vMDG23jh35btTHoWdyqXjqkqxe8n"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": []
    },
    {
      "name": "meteoraDlmmProExpandPosition",
      "docs": [
        "Appends empty ranges to a vault position."
      ],
      "discriminator": [
        215,
        108,
        67,
        73,
        160,
        61,
        98,
        190
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  114,
                  97,
                  116,
                  101,
                  103,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "position"
              }
            ]
          }
        },
        {
          "name": "pool"
        },
        {
          "name": "poolAuthority"
        },
        {
          "name": "position",
          "writable": true
        },
        {
          "name": "nftAccount"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProProgram",
          "address": "dPro1D5wiqnGMH8vMDG23jh35btTHoWdyqXjqkqxe8n"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "tickRanges",
          "type": {
            "vec": {
              "defined": {
                "name": "tickRange"
              }
            }
          }
        }
      ]
    },
    {
      "name": "meteoraDlmmProOpenLimitOrder",
      "discriminator": [
        36,
        174,
        251,
        188,
        213,
        172,
        133,
        25
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "strategy",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  114,
                  97,
                  116,
                  101,
                  103,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "limitOrder"
              }
            ]
          }
        },
        {
          "name": "strategyX",
          "docs": [
            "Jupiter strategy tracking token X, `None` only when token X is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "strategyY",
          "docs": [
            "Jupiter strategy tracking token Y, `None` only when token Y is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "vaultToken",
          "docs": [
            "Token the order sells, token X for an ask and token Y for a bid."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "tokenMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "pool",
          "writable": true
        },
        {
          "name": "poolAuthority"
        },
        {
          "name": "nftMint",
          "writable": true,
          "signer": true
        },
        {
          "name": "nftAccount",
          "writable": true
        },
        {
          "name": "tickArrayBitmapExtension",
          "writable": true,
          "optional": true
        },
        {
          "name": "reserve",
          "writable": true
        },
        {
          "name": "tokenMint"
        },
        {
          "name": "limitOrder",
          "writable": true
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "token2022Program",
          "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProProgram",
          "address": "dPro1D5wiqnGMH8vMDG23jh35btTHoWdyqXjqkqxe8n"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "parameters",
          "type": {
            "defined": {
              "name": "openLimitOrderParameters"
            }
          }
        },
        {
          "name": "remainingAccountsInfo",
          "type": {
            "defined": {
              "name": "dlmmProRemainingAccounts"
            }
          }
        }
      ]
    },
    {
      "name": "meteoraDlmmProOpenPosition",
      "discriminator": [
        158,
        184,
        57,
        5,
        95,
        68,
        74,
        57
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "strategy",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  114,
                  97,
                  116,
                  101,
                  103,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "position"
              }
            ]
          }
        },
        {
          "name": "strategyX",
          "docs": [
            "Jupiter strategy tracking token X, `None` only when token X is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "strategyY",
          "docs": [
            "Jupiter strategy tracking token Y, `None` only when token Y is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "pool",
          "docs": [
            "DLMM Pro pool, read for the pair mints"
          ]
        },
        {
          "name": "poolAuthority"
        },
        {
          "name": "nftMint",
          "writable": true,
          "signer": true
        },
        {
          "name": "nftAccount",
          "writable": true
        },
        {
          "name": "position",
          "writable": true
        },
        {
          "name": "tokenProgram",
          "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProProgram",
          "address": "dPro1D5wiqnGMH8vMDG23jh35btTHoWdyqXjqkqxe8n"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "tickRanges",
          "type": {
            "vec": {
              "defined": {
                "name": "tickRange"
              }
            }
          }
        }
      ]
    },
    {
      "name": "meteoraDlmmProRefreshFees",
      "discriminator": [
        31,
        63,
        248,
        199,
        16,
        242,
        46,
        157
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  114,
                  97,
                  116,
                  101,
                  103,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "position"
              }
            ]
          }
        },
        {
          "name": "strategyX",
          "docs": [
            "Jupiter strategy tracking token X, `None` only when token X is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "strategyY",
          "docs": [
            "Jupiter strategy tracking token Y, `None` only when token Y is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "vaultTokenX",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenXProgram"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultTokenY",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenYProgram"
              },
              {
                "kind": "account",
                "path": "tokenYMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "pool",
          "writable": true
        },
        {
          "name": "poolAuthority"
        },
        {
          "name": "position",
          "writable": true
        },
        {
          "name": "nftAccount"
        },
        {
          "name": "tickArrayBitmapExtension",
          "writable": true,
          "optional": true
        },
        {
          "name": "reserveX",
          "writable": true
        },
        {
          "name": "reserveY",
          "writable": true
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "tokenYMint"
        },
        {
          "name": "tokenXProgram"
        },
        {
          "name": "tokenYProgram"
        },
        {
          "name": "memoProgram"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProProgram",
          "address": "dPro1D5wiqnGMH8vMDG23jh35btTHoWdyqXjqkqxe8n"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "bitmap",
          "type": "u64"
        }
      ]
    },
    {
      "name": "meteoraDlmmProRemoveLiquidity",
      "discriminator": [
        51,
        49,
        29,
        125,
        197,
        236,
        119,
        83
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  114,
                  97,
                  116,
                  101,
                  103,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "position"
              }
            ]
          }
        },
        {
          "name": "strategyX",
          "docs": [
            "Jupiter strategy tracking token X, `None` only when token X is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "strategyY",
          "docs": [
            "Jupiter strategy tracking token Y, `None` only when token Y is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "vaultTokenX",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenXProgram"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultTokenY",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenYProgram"
              },
              {
                "kind": "account",
                "path": "tokenYMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "pool",
          "writable": true
        },
        {
          "name": "poolAuthority"
        },
        {
          "name": "position",
          "writable": true
        },
        {
          "name": "nftAccount"
        },
        {
          "name": "tickArrayBitmapExtension",
          "writable": true,
          "optional": true
        },
        {
          "name": "reserveX",
          "writable": true
        },
        {
          "name": "reserveY",
          "writable": true
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "tokenYMint"
        },
        {
          "name": "tokenXProgram"
        },
        {
          "name": "tokenYProgram"
        },
        {
          "name": "memoProgram"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProProgram",
          "address": "dPro1D5wiqnGMH8vMDG23jh35btTHoWdyqXjqkqxe8n"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "parameters",
          "type": {
            "defined": {
              "name": "removeLiquidityByBpsParameters"
            }
          }
        },
        {
          "name": "remainingAccountsInfo",
          "type": {
            "defined": {
              "name": "dlmmProRemainingAccounts"
            }
          }
        }
      ]
    },
    {
      "name": "meteoraDlmmProRemovePosition",
      "docs": [
        "Drops empty ranges from a vault position, returning their rent to the authority."
      ],
      "discriminator": [
        149,
        203,
        111,
        197,
        229,
        247,
        234,
        21
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  114,
                  97,
                  116,
                  101,
                  103,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "position"
              }
            ]
          }
        },
        {
          "name": "pool"
        },
        {
          "name": "poolAuthority"
        },
        {
          "name": "position",
          "writable": true
        },
        {
          "name": "nftAccount"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProProgram",
          "address": "dPro1D5wiqnGMH8vMDG23jh35btTHoWdyqXjqkqxe8n"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "parameters",
          "type": {
            "defined": {
              "name": "removePositionParameters"
            }
          }
        }
      ]
    },
    {
      "name": "meteoraDlmmProSetDelegate",
      "docs": [
        "Sets (`wallet` passed) or revokes (no `wallet`, `permission` 0) the DLMM Pro native delegate",
        "of a vault position or limit order."
      ],
      "discriminator": [
        204,
        186,
        99,
        109,
        10,
        222,
        125,
        220
      ],
      "accounts": [
        {
          "name": "authority",
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  114,
                  97,
                  116,
                  101,
                  103,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "target"
              }
            ]
          }
        },
        {
          "name": "target",
          "writable": true
        },
        {
          "name": "nftAccount",
          "docs": [
            "program checks it holds the target's NFT"
          ],
          "writable": true
        },
        {
          "name": "wallet",
          "optional": true
        },
        {
          "name": "tokenProgram",
          "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"
        },
        {
          "name": "poolAuthority"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProProgram",
          "address": "dPro1D5wiqnGMH8vMDG23jh35btTHoWdyqXjqkqxe8n"
        },
        {
          "name": "delegate",
          "docs": [
            "Only a revoke accepts a delegate; a grant is the vault authority's call."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "permission",
          "type": "u32"
        }
      ]
    },
    {
      "name": "meteoraDlmmProSwapPartialFill",
      "docs": [
        "Swaps vault funds on a DLMM Pro pool up to a tick, held to the pool price and slippage cap."
      ],
      "discriminator": [
        26,
        250,
        191,
        150,
        214,
        89,
        91,
        223
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategyX",
          "docs": [
            "Jupiter strategy tracking token X, `None` only when token X is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "strategyY",
          "docs": [
            "Jupiter strategy tracking token Y, `None` only when token Y is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "vaultTokenX",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenXProgram"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultTokenY",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenYProgram"
              },
              {
                "kind": "account",
                "path": "tokenYMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "pool",
          "writable": true
        },
        {
          "name": "poolAuthority"
        },
        {
          "name": "tickArrayBitmapExtension",
          "writable": true,
          "optional": true
        },
        {
          "name": "reserveX",
          "writable": true
        },
        {
          "name": "reserveY",
          "writable": true
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "tokenYMint"
        },
        {
          "name": "oracle",
          "writable": true
        },
        {
          "name": "tokenXProgram"
        },
        {
          "name": "tokenYProgram"
        },
        {
          "name": "memoProgram"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProProgram",
          "address": "dPro1D5wiqnGMH8vMDG23jh35btTHoWdyqXjqkqxe8n"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "swapForY",
          "type": "bool"
        },
        {
          "name": "parameters",
          "type": {
            "defined": {
              "name": "swapPartialFillParameters"
            }
          }
        },
        {
          "name": "remainingAccountsInfo",
          "type": {
            "defined": {
              "name": "dlmmProRemainingAccounts"
            }
          }
        }
      ]
    },
    {
      "name": "meteoraDlmmRemoveLiquidity",
      "discriminator": [
        185,
        228,
        248,
        124,
        57,
        133,
        19,
        192
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "strategyX",
          "docs": [
            "Jupiter strategy tracking token X, `None` only when token X is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "strategyY",
          "docs": [
            "Jupiter strategy tracking token Y, `None` only when token Y is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "vaultTokenX",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenXProgram"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultTokenY",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenYProgram"
              },
              {
                "kind": "account",
                "path": "tokenYMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "position",
          "writable": true
        },
        {
          "name": "lbPair",
          "writable": true
        },
        {
          "name": "binArrayBitmapExtension",
          "writable": true,
          "optional": true
        },
        {
          "name": "reserveX",
          "writable": true
        },
        {
          "name": "reserveY",
          "writable": true
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "tokenYMint"
        },
        {
          "name": "tokenXProgram"
        },
        {
          "name": "tokenYProgram"
        },
        {
          "name": "memoProgram"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProgram",
          "address": "LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "params",
          "type": {
            "defined": {
              "name": "meteoraDlmmRemoveLiquidityParams"
            }
          }
        }
      ]
    },
    {
      "name": "meteoraDlmmRemoveLiquidityRange",
      "discriminator": [
        64,
        103,
        62,
        42,
        168,
        22,
        210,
        38
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "strategyX",
          "docs": [
            "Jupiter strategy tracking token X, `None` only when token X is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "strategyY",
          "docs": [
            "Jupiter strategy tracking token Y, `None` only when token Y is the deposit mint."
          ],
          "optional": true
        },
        {
          "name": "vaultTokenX",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenXProgram"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultTokenY",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenYProgram"
              },
              {
                "kind": "account",
                "path": "tokenYMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "position",
          "writable": true
        },
        {
          "name": "lbPair",
          "writable": true
        },
        {
          "name": "binArrayBitmapExtension",
          "writable": true,
          "optional": true
        },
        {
          "name": "reserveX",
          "writable": true
        },
        {
          "name": "reserveY",
          "writable": true
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "tokenYMint"
        },
        {
          "name": "tokenXProgram"
        },
        {
          "name": "tokenYProgram"
        },
        {
          "name": "memoProgram"
        },
        {
          "name": "eventAuthority"
        },
        {
          "name": "dlmmProgram",
          "address": "LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "params",
          "type": {
            "defined": {
              "name": "meteoraDlmmRemoveLiquidityParams"
            }
          }
        },
        {
          "name": "fromBinId",
          "type": "i32"
        },
        {
          "name": "toBinId",
          "type": "i32"
        }
      ]
    },
    {
      "name": "navOverride",
      "discriminator": [
        64,
        177,
        154,
        150,
        27,
        191,
        22,
        94
      ],
      "accounts": [
        {
          "name": "admin",
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "depositMint"
        },
        {
          "name": "shareMint"
        },
        {
          "name": "vaultTokenAccount",
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "depositMintTokenProgram"
              },
              {
                "kind": "account",
                "path": "depositMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "depositMintTokenProgram"
        }
      ],
      "args": [
        {
          "name": "totalAssets",
          "type": "u64"
        }
      ]
    },
    {
      "name": "navUpdate",
      "discriminator": [
        160,
        233,
        51,
        210,
        244,
        205,
        116,
        61
      ],
      "accounts": [
        {
          "name": "navUpdater",
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "depositMint"
        },
        {
          "name": "shareMint"
        },
        {
          "name": "vaultTokenAccount",
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "depositMintTokenProgram"
              },
              {
                "kind": "account",
                "path": "depositMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "depositMintTokenProgram"
        }
      ],
      "args": [
        {
          "name": "totalAssets",
          "type": "u64"
        }
      ]
    },
    {
      "name": "phoenixCancelConditionalOrder",
      "discriminator": [
        177,
        46,
        151,
        9,
        129,
        216,
        125,
        240
      ],
      "accounts": [
        {
          "name": "authority",
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "traderAccount",
          "writable": true
        },
        {
          "name": "conditionalOrders",
          "writable": true
        },
        {
          "name": "orderbook",
          "writable": true
        },
        {
          "name": "globalConfig",
          "address": "2zskx2iyCvb6Stg7RBZkt1f6MrF4dpYtMG3yMvKwqtUZ"
        },
        {
          "name": "logAuthority",
          "address": "GdxfTLSsdSY37G6fZoYtdGDSfgFnbT2EmRpuePZxWShS"
        },
        {
          "name": "phoenixProgram",
          "address": "EtrnLzgbS7nMMy5fbD42kXiUzGg8XQzJ972Xtk1cjWih"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "cancel",
          "type": {
            "defined": {
              "name": "phoenixConditionalOrderCancel"
            }
          }
        }
      ]
    },
    {
      "name": "phoenixCancelOrders",
      "discriminator": [
        29,
        144,
        12,
        190,
        214,
        75,
        0,
        42
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "traderAccount",
          "writable": true
        },
        {
          "name": "perpAssetMap",
          "writable": true
        },
        {
          "name": "orderbook",
          "writable": true
        },
        {
          "name": "splineCollection",
          "writable": true
        },
        {
          "name": "globalConfig",
          "writable": true,
          "address": "2zskx2iyCvb6Stg7RBZkt1f6MrF4dpYtMG3yMvKwqtUZ"
        },
        {
          "name": "logAuthority",
          "address": "GdxfTLSsdSY37G6fZoYtdGDSfgFnbT2EmRpuePZxWShS"
        },
        {
          "name": "phoenixProgram",
          "address": "EtrnLzgbS7nMMy5fbD42kXiUzGg8XQzJ972Xtk1cjWih"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "mode",
          "type": {
            "defined": {
              "name": "phoenixCancelMode"
            }
          }
        }
      ]
    },
    {
      "name": "phoenixCreateConditionalOrdersAccount",
      "discriminator": [
        59,
        199,
        15,
        105,
        155,
        208,
        27,
        203
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "traderAccount"
        },
        {
          "name": "conditionalOrders",
          "writable": true
        },
        {
          "name": "globalConfig",
          "address": "2zskx2iyCvb6Stg7RBZkt1f6MrF4dpYtMG3yMvKwqtUZ"
        },
        {
          "name": "logAuthority",
          "address": "GdxfTLSsdSY37G6fZoYtdGDSfgFnbT2EmRpuePZxWShS"
        },
        {
          "name": "phoenixProgram",
          "address": "EtrnLzgbS7nMMy5fbD42kXiUzGg8XQzJ972Xtk1cjWih"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "capacity",
          "type": "u8"
        }
      ]
    },
    {
      "name": "phoenixDepositFunds",
      "discriminator": [
        159,
        150,
        61,
        11,
        204,
        241,
        235,
        131
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "usdcMint",
          "address": "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"
        },
        {
          "name": "canonicalMint",
          "docs": [
            "validated against the phoenix global configuration in [handler]"
          ],
          "writable": true
        },
        {
          "name": "vaultUsdcTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "usdcMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultCanonicalTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "canonicalMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "traderAccount",
          "writable": true
        },
        {
          "name": "emberState",
          "address": "6ur7v6AXNpnHeEb6xuk7PyezvZ1i5GrgYyWZkNCpzbRz"
        },
        {
          "name": "emberVault",
          "writable": true,
          "address": "FKcEb4TdPDTRuMnQDpSEPQBcrm15S73xiUD6Qf8ZLUkq"
        },
        {
          "name": "globalVault",
          "writable": true
        },
        {
          "name": "globalConfig",
          "writable": true,
          "address": "2zskx2iyCvb6Stg7RBZkt1f6MrF4dpYtMG3yMvKwqtUZ"
        },
        {
          "name": "logAuthority",
          "address": "GdxfTLSsdSY37G6fZoYtdGDSfgFnbT2EmRpuePZxWShS"
        },
        {
          "name": "phoenixProgram",
          "address": "EtrnLzgbS7nMMy5fbD42kXiUzGg8XQzJ972Xtk1cjWih"
        },
        {
          "name": "emberProgram",
          "address": "EMBERpYNE6ehWmXymZZS2skiFmCa9V5dp14e1iduM5qy"
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "phoenixEmberWithdraw",
      "discriminator": [
        240,
        165,
        22,
        27,
        12,
        80,
        60,
        10
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "usdcMint",
          "address": "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"
        },
        {
          "name": "canonicalMint",
          "docs": [
            "validated against the phoenix global configuration in [handler]"
          ],
          "writable": true
        },
        {
          "name": "vaultUsdcTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "usdcMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultCanonicalTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "canonicalMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "emberState",
          "address": "6ur7v6AXNpnHeEb6xuk7PyezvZ1i5GrgYyWZkNCpzbRz"
        },
        {
          "name": "emberVault",
          "writable": true,
          "address": "FKcEb4TdPDTRuMnQDpSEPQBcrm15S73xiUD6Qf8ZLUkq"
        },
        {
          "name": "globalConfig",
          "address": "2zskx2iyCvb6Stg7RBZkt1f6MrF4dpYtMG3yMvKwqtUZ"
        },
        {
          "name": "emberProgram",
          "address": "EMBERpYNE6ehWmXymZZS2skiFmCa9V5dp14e1iduM5qy"
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": []
    },
    {
      "name": "phoenixFundSubaccount",
      "discriminator": [
        110,
        234,
        79,
        207,
        35,
        60,
        37,
        180
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "parentStrategy",
          "docs": [
            "The vault's cross-margin Phoenix strategy, validated in [handler]"
          ],
          "writable": true
        },
        {
          "name": "parentTraderAccount",
          "writable": true
        },
        {
          "name": "childStrategy",
          "docs": [
            "The child's isolated Phoenix strategy, validated in [handler]"
          ],
          "writable": true
        },
        {
          "name": "childTraderAccount",
          "writable": true
        },
        {
          "name": "perpAssetMap"
        },
        {
          "name": "globalConfig",
          "writable": true,
          "address": "2zskx2iyCvb6Stg7RBZkt1f6MrF4dpYtMG3yMvKwqtUZ"
        },
        {
          "name": "logAuthority",
          "address": "GdxfTLSsdSY37G6fZoYtdGDSfgFnbT2EmRpuePZxWShS"
        },
        {
          "name": "phoenixProgram",
          "address": "EtrnLzgbS7nMMy5fbD42kXiUzGg8XQzJ972Xtk1cjWih"
        },
        {
          "name": "hawkeyeProgram",
          "address": "RiSeVw3ZjNfsaXPRb4mgaqYaEEt41pNNJoDvVh7pgQj"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "phoenixInitializeStrategy",
      "discriminator": [
        64,
        161,
        237,
        231,
        163,
        236,
        121,
        51
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "strategy",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  114,
                  97,
                  116,
                  101,
                  103,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "traderAccount"
              }
            ]
          }
        },
        {
          "name": "traderAccount",
          "writable": true
        },
        {
          "name": "canonicalMint",
          "docs": [
            "validated against the phoenix global configuration in [handler]"
          ]
        },
        {
          "name": "vaultCanonicalTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "canonicalMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "globalConfig",
          "address": "2zskx2iyCvb6Stg7RBZkt1f6MrF4dpYtMG3yMvKwqtUZ"
        },
        {
          "name": "logAuthority",
          "address": "GdxfTLSsdSY37G6fZoYtdGDSfgFnbT2EmRpuePZxWShS"
        },
        {
          "name": "phoenixProgram",
          "address": "EtrnLzgbS7nMMy5fbD42kXiUzGg8XQzJ972Xtk1cjWih"
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": []
    },
    {
      "name": "phoenixPlaceLimitOrder",
      "discriminator": [
        87,
        65,
        210,
        176,
        59,
        77,
        235,
        130
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "traderAccount",
          "writable": true
        },
        {
          "name": "perpAssetMap",
          "writable": true
        },
        {
          "name": "orderbook",
          "writable": true
        },
        {
          "name": "splineCollection",
          "writable": true
        },
        {
          "name": "globalConfig",
          "writable": true,
          "address": "2zskx2iyCvb6Stg7RBZkt1f6MrF4dpYtMG3yMvKwqtUZ"
        },
        {
          "name": "logAuthority",
          "address": "GdxfTLSsdSY37G6fZoYtdGDSfgFnbT2EmRpuePZxWShS"
        },
        {
          "name": "phoenixProgram",
          "address": "EtrnLzgbS7nMMy5fbD42kXiUzGg8XQzJ972Xtk1cjWih"
        },
        {
          "name": "hawkeyeProgram",
          "address": "RiSeVw3ZjNfsaXPRb4mgaqYaEEt41pNNJoDvVh7pgQj"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "params",
          "type": {
            "defined": {
              "name": "phoenixLimitOrderParams"
            }
          }
        }
      ]
    },
    {
      "name": "phoenixPlaceMarketOrder",
      "discriminator": [
        115,
        228,
        12,
        84,
        57,
        206,
        20,
        54
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "traderAccount",
          "writable": true
        },
        {
          "name": "perpAssetMap",
          "writable": true
        },
        {
          "name": "orderbook",
          "writable": true
        },
        {
          "name": "splineCollection",
          "writable": true
        },
        {
          "name": "globalConfig",
          "writable": true,
          "address": "2zskx2iyCvb6Stg7RBZkt1f6MrF4dpYtMG3yMvKwqtUZ"
        },
        {
          "name": "logAuthority",
          "address": "GdxfTLSsdSY37G6fZoYtdGDSfgFnbT2EmRpuePZxWShS"
        },
        {
          "name": "phoenixProgram",
          "address": "EtrnLzgbS7nMMy5fbD42kXiUzGg8XQzJ972Xtk1cjWih"
        },
        {
          "name": "hawkeyeProgram",
          "address": "RiSeVw3ZjNfsaXPRb4mgaqYaEEt41pNNJoDvVh7pgQj"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "params",
          "type": {
            "defined": {
              "name": "phoenixMarketOrderParams"
            }
          }
        }
      ]
    },
    {
      "name": "phoenixPlacePositionConditionalOrder",
      "discriminator": [
        122,
        157,
        94,
        180,
        131,
        76,
        217,
        92
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "traderAccount",
          "writable": true
        },
        {
          "name": "conditionalOrders",
          "writable": true
        },
        {
          "name": "perpAssetMap",
          "writable": true
        },
        {
          "name": "orderbook",
          "writable": true
        },
        {
          "name": "splineCollection",
          "writable": true
        },
        {
          "name": "globalConfig",
          "address": "2zskx2iyCvb6Stg7RBZkt1f6MrF4dpYtMG3yMvKwqtUZ"
        },
        {
          "name": "logAuthority",
          "address": "GdxfTLSsdSY37G6fZoYtdGDSfgFnbT2EmRpuePZxWShS"
        },
        {
          "name": "phoenixProgram",
          "address": "EtrnLzgbS7nMMy5fbD42kXiUzGg8XQzJ972Xtk1cjWih"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "order",
          "type": {
            "defined": {
              "name": "phoenixPositionConditionalOrder"
            }
          }
        }
      ]
    },
    {
      "name": "phoenixRegisterSubaccount",
      "discriminator": [
        20,
        161,
        211,
        93,
        239,
        252,
        29,
        111
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "parentStrategy",
          "docs": [
            "The vault's cross-margin Phoenix strategy, validated in [handler]"
          ]
        },
        {
          "name": "parentTraderAccount"
        },
        {
          "name": "strategy",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  114,
                  97,
                  116,
                  101,
                  103,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "childTraderAccount"
              }
            ]
          }
        },
        {
          "name": "childTraderAccount",
          "writable": true
        },
        {
          "name": "globalConfig",
          "writable": true,
          "address": "2zskx2iyCvb6Stg7RBZkt1f6MrF4dpYtMG3yMvKwqtUZ"
        },
        {
          "name": "logAuthority",
          "address": "GdxfTLSsdSY37G6fZoYtdGDSfgFnbT2EmRpuePZxWShS"
        },
        {
          "name": "phoenixProgram",
          "address": "EtrnLzgbS7nMMy5fbD42kXiUzGg8XQzJ972Xtk1cjWih"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "childIndex",
          "type": "u8"
        }
      ]
    },
    {
      "name": "phoenixSweepSubaccount",
      "discriminator": [
        242,
        137,
        55,
        135,
        217,
        168,
        33,
        74
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "parentStrategy",
          "docs": [
            "The vault's cross-margin Phoenix strategy, validated in [handler]"
          ],
          "writable": true
        },
        {
          "name": "parentTraderAccount",
          "writable": true
        },
        {
          "name": "childStrategy",
          "docs": [
            "The child's isolated Phoenix strategy, validated in [handler]"
          ],
          "writable": true
        },
        {
          "name": "childTraderAccount",
          "writable": true
        },
        {
          "name": "perpAssetMap"
        },
        {
          "name": "globalConfig",
          "writable": true,
          "address": "2zskx2iyCvb6Stg7RBZkt1f6MrF4dpYtMG3yMvKwqtUZ"
        },
        {
          "name": "logAuthority",
          "address": "GdxfTLSsdSY37G6fZoYtdGDSfgFnbT2EmRpuePZxWShS"
        },
        {
          "name": "phoenixProgram",
          "address": "EtrnLzgbS7nMMy5fbD42kXiUzGg8XQzJ972Xtk1cjWih"
        },
        {
          "name": "hawkeyeProgram",
          "address": "RiSeVw3ZjNfsaXPRb4mgaqYaEEt41pNNJoDvVh7pgQj"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": []
    },
    {
      "name": "phoenixWithdrawFunds",
      "discriminator": [
        95,
        155,
        192,
        77,
        108,
        208,
        4,
        75
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "usdcMint",
          "address": "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"
        },
        {
          "name": "canonicalMint",
          "docs": [
            "validated against the phoenix global configuration in [handler]"
          ],
          "writable": true
        },
        {
          "name": "vaultUsdcTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "usdcMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultCanonicalTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "canonicalMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "traderAccount",
          "writable": true
        },
        {
          "name": "perpAssetMap",
          "writable": true
        },
        {
          "name": "withdrawQueue",
          "writable": true
        },
        {
          "name": "emberState",
          "address": "6ur7v6AXNpnHeEb6xuk7PyezvZ1i5GrgYyWZkNCpzbRz"
        },
        {
          "name": "emberVault",
          "writable": true,
          "address": "FKcEb4TdPDTRuMnQDpSEPQBcrm15S73xiUD6Qf8ZLUkq"
        },
        {
          "name": "globalVault",
          "writable": true
        },
        {
          "name": "globalConfig",
          "writable": true,
          "address": "2zskx2iyCvb6Stg7RBZkt1f6MrF4dpYtMG3yMvKwqtUZ"
        },
        {
          "name": "logAuthority",
          "address": "GdxfTLSsdSY37G6fZoYtdGDSfgFnbT2EmRpuePZxWShS"
        },
        {
          "name": "phoenixProgram",
          "address": "EtrnLzgbS7nMMy5fbD42kXiUzGg8XQzJ972Xtk1cjWih"
        },
        {
          "name": "emberProgram",
          "address": "EMBERpYNE6ehWmXymZZS2skiFmCa9V5dp14e1iduM5qy"
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "swapAuthoritySweep",
      "discriminator": [
        24,
        72,
        26,
        162,
        8,
        162,
        28,
        75
      ],
      "accounts": [
        {
          "name": "sweeper",
          "writable": true,
          "signer": true
        },
        {
          "name": "vault"
        },
        {
          "name": "rentReceiver",
          "writable": true
        },
        {
          "name": "swapAuthority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  119,
                  97,
                  112,
                  95,
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              }
            ]
          }
        },
        {
          "name": "mint"
        },
        {
          "name": "swapAuthorityTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "swapAuthority"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultTokenAccount",
          "docs": [
            "Opened for an intermediate mint the vault has never held."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "vaultAddDelegate",
      "discriminator": [
        79,
        187,
        222,
        149,
        5,
        154,
        182,
        92
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "delegateAuthority"
        },
        {
          "name": "delegate",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  100,
                  101,
                  108,
                  101,
                  103,
                  97,
                  116,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "delegateAuthority"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "args",
          "type": {
            "defined": {
              "name": "vaultDelegateArgs"
            }
          }
        }
      ]
    },
    {
      "name": "vaultClaimManagerFee",
      "discriminator": [
        18,
        28,
        36,
        145,
        97,
        137,
        184,
        195
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "shareMint",
          "writable": true
        },
        {
          "name": "authorityShareTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "authority"
              },
              {
                "kind": "account",
                "path": "shareTokenProgram"
              },
              {
                "kind": "account",
                "path": "shareMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "shareTokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        }
      ],
      "args": []
    },
    {
      "name": "vaultClose",
      "discriminator": [
        81,
        73,
        155,
        182,
        37,
        130,
        252,
        91
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "depositMint"
        },
        {
          "name": "shareMint"
        },
        {
          "name": "vaultTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "depositMintTokenProgram"
              },
              {
                "kind": "account",
                "path": "depositMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "depositEscrow",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  100,
                  101,
                  112,
                  111,
                  115,
                  105,
                  116,
                  95,
                  101,
                  115,
                  99,
                  114,
                  111,
                  119
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              }
            ]
          }
        },
        {
          "name": "shareEscrow",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  104,
                  97,
                  114,
                  101,
                  95,
                  101,
                  115,
                  99,
                  114,
                  111,
                  119
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              }
            ]
          }
        },
        {
          "name": "depositMintTokenProgram"
        },
        {
          "name": "shareTokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "vaultCloseStrategy",
      "discriminator": [
        4,
        42,
        86,
        18,
        195,
        86,
        62,
        206
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "strategy",
          "writable": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "delegate",
          "docs": [
            "Required when `authority` is a delegate rather than the vault authority."
          ],
          "optional": true
        }
      ],
      "args": []
    },
    {
      "name": "vaultCreateShareMetadata",
      "discriminator": [
        227,
        101,
        28,
        150,
        74,
        245,
        79,
        177
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "shareMint"
        },
        {
          "name": "metadata",
          "writable": true
        },
        {
          "name": "metadataProgram",
          "address": "metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "args",
          "type": {
            "defined": {
              "name": "vaultShareMetadataArgs"
            }
          }
        }
      ]
    },
    {
      "name": "vaultForgivenessUpdate",
      "discriminator": [
        139,
        4,
        231,
        104,
        187,
        170,
        240,
        27
      ],
      "accounts": [
        {
          "name": "admin",
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        }
      ],
      "args": [
        {
          "name": "forgivenessBps",
          "type": "u16"
        }
      ]
    },
    {
      "name": "vaultFreeze",
      "docs": [
        "Freezes the vault, only the config admin can lift it."
      ],
      "discriminator": [
        80,
        82,
        135,
        152,
        85,
        135,
        109,
        141
      ],
      "accounts": [
        {
          "name": "authority",
          "signer": true
        },
        {
          "name": "vault",
          "writable": true
        }
      ],
      "args": []
    },
    {
      "name": "vaultGoLive",
      "docs": [
        "A graduated manager opens a selection vault to public deposits."
      ],
      "discriminator": [
        68,
        252,
        191,
        253,
        80,
        67,
        7,
        120
      ],
      "accounts": [
        {
          "name": "authority",
          "signer": true
        },
        {
          "name": "manager"
        },
        {
          "name": "vault",
          "writable": true
        }
      ],
      "args": []
    },
    {
      "name": "vaultInitialize",
      "discriminator": [
        164,
        192,
        189,
        148,
        250,
        255,
        120,
        250
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "writable": true
        },
        {
          "name": "manager"
        },
        {
          "name": "vault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "config"
              }
            ]
          }
        },
        {
          "name": "depositMint"
        },
        {
          "name": "shareMint",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  104,
                  97,
                  114,
                  101,
                  95,
                  109,
                  105,
                  110,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              }
            ]
          }
        },
        {
          "name": "vaultTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "depositMintTokenProgram"
              },
              {
                "kind": "account",
                "path": "depositMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "depositEscrow",
          "docs": [
            "Holds pending deposits until resolved."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  100,
                  101,
                  112,
                  111,
                  115,
                  105,
                  116,
                  95,
                  101,
                  115,
                  99,
                  114,
                  111,
                  119
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              }
            ]
          }
        },
        {
          "name": "shareEscrow",
          "docs": [
            "Holds pending withdrawal shares until resolved."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  104,
                  97,
                  114,
                  101,
                  95,
                  101,
                  115,
                  99,
                  114,
                  111,
                  119
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "depositMintTokenProgram"
        },
        {
          "name": "shareTokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        }
      ],
      "args": [
        {
          "name": "args",
          "type": {
            "defined": {
              "name": "vaultInitializeArgs"
            }
          }
        }
      ]
    },
    {
      "name": "vaultRemoveDelegate",
      "discriminator": [
        103,
        183,
        246,
        205,
        88,
        47,
        178,
        146
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "delegate",
          "writable": true
        }
      ],
      "args": []
    },
    {
      "name": "vaultUpdate",
      "discriminator": [
        128,
        43,
        102,
        9,
        194,
        204,
        17,
        133
      ],
      "accounts": [
        {
          "name": "authority",
          "signer": true
        },
        {
          "name": "vault",
          "writable": true
        }
      ],
      "args": [
        {
          "name": "args",
          "type": {
            "defined": {
              "name": "vaultUpdateArgs"
            }
          }
        }
      ]
    },
    {
      "name": "vaultUpdateDelegate",
      "discriminator": [
        147,
        136,
        154,
        215,
        179,
        64,
        225,
        255
      ],
      "accounts": [
        {
          "name": "authority",
          "signer": true
        },
        {
          "name": "vault"
        },
        {
          "name": "delegate",
          "writable": true
        }
      ],
      "args": [
        {
          "name": "args",
          "type": {
            "defined": {
              "name": "vaultDelegateArgs"
            }
          }
        }
      ]
    },
    {
      "name": "vaultUpdateShareMetadata",
      "discriminator": [
        141,
        37,
        58,
        190,
        67,
        111,
        4,
        170
      ],
      "accounts": [
        {
          "name": "admin",
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault"
        },
        {
          "name": "metadata",
          "writable": true
        },
        {
          "name": "metadataProgram",
          "address": "metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s"
        }
      ],
      "args": [
        {
          "name": "args",
          "type": {
            "defined": {
              "name": "vaultShareMetadataArgs"
            }
          }
        }
      ]
    },
    {
      "name": "withdrawalRequestApprove",
      "discriminator": [
        87,
        160,
        33,
        175,
        212,
        105,
        61,
        23
      ],
      "accounts": [
        {
          "name": "authority",
          "signer": true
        },
        {
          "name": "vault"
        },
        {
          "name": "withdrawer"
        },
        {
          "name": "withdrawalRequest",
          "writable": true
        }
      ],
      "args": [
        {
          "name": "shares",
          "type": "u64"
        }
      ]
    },
    {
      "name": "withdrawalRequestCancel",
      "discriminator": [
        237,
        193,
        42,
        53,
        129,
        151,
        162,
        253
      ],
      "accounts": [
        {
          "name": "withdrawer",
          "writable": true,
          "signer": true
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "withdrawalRequest",
          "writable": true
        },
        {
          "name": "shareMint"
        },
        {
          "name": "withdrawerShareTokenAccount",
          "docs": [
            "Recreated when the withdrawer closed it while the request held every share; they sign here,",
            "so they pay for it themselves."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "withdrawer"
              },
              {
                "kind": "account",
                "path": "shareTokenProgram"
              },
              {
                "kind": "account",
                "path": "shareMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "shareEscrow",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  104,
                  97,
                  114,
                  101,
                  95,
                  101,
                  115,
                  99,
                  114,
                  111,
                  119
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              }
            ]
          }
        },
        {
          "name": "shareTokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "withdrawalRequestCreate",
      "discriminator": [
        193,
        105,
        100,
        175,
        230,
        216,
        84,
        246
      ],
      "accounts": [
        {
          "name": "withdrawer",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "withdrawalRequest",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  119,
                  105,
                  116,
                  104,
                  100,
                  114,
                  97,
                  119,
                  97,
                  108,
                  95,
                  114,
                  101,
                  113,
                  117,
                  101,
                  115,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "withdrawer"
              }
            ]
          }
        },
        {
          "name": "depositMint"
        },
        {
          "name": "shareMint"
        },
        {
          "name": "withdrawerShareTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "withdrawer"
              },
              {
                "kind": "account",
                "path": "shareTokenProgram"
              },
              {
                "kind": "account",
                "path": "shareMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "shareEscrow",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  104,
                  97,
                  114,
                  101,
                  95,
                  101,
                  115,
                  99,
                  114,
                  111,
                  119
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "depositMintTokenProgram"
        },
        {
          "name": "shareTokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        }
      ],
      "args": [
        {
          "name": "shares",
          "type": "u64"
        }
      ]
    },
    {
      "name": "withdrawalRequestReject",
      "discriminator": [
        229,
        19,
        254,
        250,
        208,
        152,
        36,
        0
      ],
      "accounts": [
        {
          "name": "rejecter",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "withdrawer",
          "writable": true
        },
        {
          "name": "withdrawalRequest",
          "writable": true
        },
        {
          "name": "shareMint"
        },
        {
          "name": "withdrawerShareTokenAccount",
          "docs": [
            "out the associated token address so the constraint checks it and clients still derive it."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "withdrawer"
              },
              {
                "kind": "account",
                "path": "shareTokenProgram"
              },
              {
                "kind": "account",
                "path": "shareMint"
              }
            ],
            "program": {
              "kind": "account",
              "path": "associatedTokenProgram"
            }
          }
        },
        {
          "name": "shareEscrow",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  104,
                  97,
                  114,
                  101,
                  95,
                  101,
                  115,
                  99,
                  114,
                  111,
                  119
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              }
            ]
          }
        },
        {
          "name": "shareTokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "withdrawalRequestResolve",
      "discriminator": [
        176,
        218,
        60,
        55,
        25,
        158,
        8,
        133
      ],
      "accounts": [
        {
          "name": "resolver",
          "writable": true,
          "signer": true
        },
        {
          "name": "config"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "withdrawer",
          "writable": true
        },
        {
          "name": "withdrawalRequest",
          "writable": true
        },
        {
          "name": "depositMint"
        },
        {
          "name": "shareMint",
          "writable": true
        },
        {
          "name": "withdrawerTokenAccount",
          "docs": [
            "spell out the associated token address so the constraint checks it and clients still derive it."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "withdrawer"
              },
              {
                "kind": "account",
                "path": "depositMintTokenProgram"
              },
              {
                "kind": "account",
                "path": "depositMint"
              }
            ],
            "program": {
              "kind": "account",
              "path": "associatedTokenProgram"
            }
          }
        },
        {
          "name": "vaultTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "depositMintTokenProgram"
              },
              {
                "kind": "account",
                "path": "depositMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "shareEscrow",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  104,
                  97,
                  114,
                  101,
                  95,
                  101,
                  115,
                  99,
                  114,
                  111,
                  119
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              }
            ]
          }
        },
        {
          "name": "depositMintTokenProgram"
        },
        {
          "name": "shareTokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "unwrapAccount",
          "docs": [
            "Passed for a wSOL vault: the payout goes through it and is closed into the withdrawer as native SOL."
          ],
          "writable": true,
          "optional": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  117,
                  110,
                  119,
                  114,
                  97,
                  112
                ]
              },
              {
                "kind": "account",
                "path": "withdrawalRequest"
              }
            ]
          }
        }
      ],
      "args": []
    }
  ],
  "accounts": [
    {
      "name": "authorityTransfer",
      "discriminator": [
        43,
        243,
        199,
        71,
        139,
        255,
        231,
        113
      ]
    },
    {
      "name": "config",
      "discriminator": [
        155,
        12,
        170,
        224,
        30,
        250,
        204,
        130
      ]
    },
    {
      "name": "delegate",
      "discriminator": [
        92,
        145,
        166,
        111,
        11,
        38,
        38,
        247
      ]
    },
    {
      "name": "depositRequest",
      "discriminator": [
        86,
        27,
        56,
        8,
        25,
        62,
        62,
        243
      ]
    },
    {
      "name": "lbPair",
      "discriminator": [
        33,
        11,
        49,
        98,
        181,
        101,
        177,
        13
      ]
    },
    {
      "name": "manager",
      "discriminator": [
        221,
        78,
        171,
        233,
        213,
        142,
        113,
        56
      ]
    },
    {
      "name": "pool",
      "discriminator": [
        241,
        154,
        109,
        4,
        17,
        177,
        109,
        188
      ]
    },
    {
      "name": "positionV2",
      "discriminator": [
        117,
        176,
        212,
        199,
        245,
        180,
        133,
        182
      ]
    },
    {
      "name": "strategy",
      "discriminator": [
        174,
        110,
        39,
        119,
        82,
        106,
        169,
        102
      ]
    },
    {
      "name": "vault",
      "discriminator": [
        211,
        8,
        232,
        43,
        2,
        152,
        117,
        119
      ]
    },
    {
      "name": "withdrawalRequest",
      "discriminator": [
        242,
        88,
        147,
        173,
        182,
        62,
        229,
        193
      ]
    }
  ],
  "events": [
    {
      "name": "adminAccepted",
      "discriminator": [
        174,
        12,
        76,
        139,
        158,
        99,
        110,
        254
      ]
    },
    {
      "name": "adminNominated",
      "discriminator": [
        22,
        247,
        53,
        33,
        59,
        59,
        68,
        112
      ]
    },
    {
      "name": "authorityTransferApproved",
      "discriminator": [
        145,
        68,
        248,
        178,
        102,
        26,
        66,
        141
      ]
    },
    {
      "name": "authorityTransferRejected",
      "discriminator": [
        192,
        53,
        146,
        46,
        121,
        165,
        194,
        49
      ]
    },
    {
      "name": "authorityTransferRequested",
      "discriminator": [
        27,
        239,
        193,
        191,
        19,
        210,
        16,
        219
      ]
    },
    {
      "name": "authorityTransferred",
      "discriminator": [
        245,
        109,
        179,
        54,
        135,
        92,
        22,
        64
      ]
    },
    {
      "name": "burnedSharesRecovered",
      "discriminator": [
        63,
        94,
        199,
        161,
        145,
        124,
        191,
        39
      ]
    },
    {
      "name": "candidateAdded",
      "discriminator": [
        9,
        175,
        28,
        103,
        37,
        207,
        53,
        59
      ]
    },
    {
      "name": "configInitialized",
      "discriminator": [
        181,
        49,
        200,
        156,
        19,
        167,
        178,
        91
      ]
    },
    {
      "name": "configMigrated",
      "discriminator": [
        115,
        69,
        99,
        100,
        192,
        77,
        40,
        50
      ]
    },
    {
      "name": "configUpdated",
      "discriminator": [
        40,
        241,
        230,
        122,
        11,
        19,
        198,
        194
      ]
    },
    {
      "name": "delegateAdded",
      "discriminator": [
        96,
        159,
        58,
        144,
        26,
        171,
        141,
        70
      ]
    },
    {
      "name": "delegateRemoved",
      "discriminator": [
        91,
        243,
        235,
        175,
        109,
        235,
        217,
        84
      ]
    },
    {
      "name": "delegateUpdated",
      "discriminator": [
        103,
        221,
        114,
        118,
        109,
        141,
        48,
        134
      ]
    },
    {
      "name": "depositApproved",
      "discriminator": [
        229,
        217,
        230,
        247,
        42,
        220,
        160,
        243
      ]
    },
    {
      "name": "depositCancelled",
      "discriminator": [
        233,
        23,
        42,
        206,
        203,
        207,
        147,
        35
      ]
    },
    {
      "name": "depositRejected",
      "discriminator": [
        142,
        2,
        235,
        2,
        171,
        247,
        250,
        10
      ]
    },
    {
      "name": "depositRequested",
      "discriminator": [
        35,
        33,
        229,
        138,
        116,
        238,
        192,
        22
      ]
    },
    {
      "name": "depositResolved",
      "discriminator": [
        216,
        235,
        58,
        75,
        83,
        136,
        113,
        227
      ]
    },
    {
      "name": "escrowClosed",
      "discriminator": [
        109,
        20,
        57,
        51,
        217,
        118,
        3,
        173
      ]
    },
    {
      "name": "escrowCreated",
      "discriminator": [
        70,
        127,
        105,
        102,
        92,
        97,
        7,
        173
      ]
    },
    {
      "name": "escrowDefunded",
      "discriminator": [
        251,
        203,
        186,
        83,
        156,
        63,
        143,
        233
      ]
    },
    {
      "name": "escrowFunded",
      "discriminator": [
        228,
        243,
        166,
        74,
        22,
        167,
        157,
        244
      ]
    },
    {
      "name": "escrowTransferred",
      "discriminator": [
        156,
        171,
        65,
        74,
        45,
        174,
        31,
        130
      ]
    },
    {
      "name": "jupiterSwapped",
      "discriminator": [
        239,
        53,
        117,
        117,
        250,
        201,
        183,
        8
      ]
    },
    {
      "name": "kaminoBorrowed",
      "discriminator": [
        174,
        239,
        193,
        221,
        76,
        59,
        90,
        212
      ]
    },
    {
      "name": "kaminoDeposited",
      "discriminator": [
        73,
        107,
        93,
        96,
        98,
        51,
        190,
        69
      ]
    },
    {
      "name": "kaminoQueueSwept",
      "discriminator": [
        154,
        128,
        230,
        236,
        47,
        175,
        31,
        184
      ]
    },
    {
      "name": "kaminoRepaid",
      "discriminator": [
        79,
        216,
        236,
        136,
        5,
        181,
        221,
        236
      ]
    },
    {
      "name": "kaminoRewardClaimed",
      "discriminator": [
        248,
        164,
        111,
        210,
        150,
        54,
        73,
        50
      ]
    },
    {
      "name": "kaminoWithdrawCancelled",
      "discriminator": [
        239,
        84,
        164,
        73,
        64,
        241,
        56,
        147
      ]
    },
    {
      "name": "kaminoWithdrawQueued",
      "discriminator": [
        219,
        252,
        240,
        239,
        129,
        255,
        148,
        102
      ]
    },
    {
      "name": "kaminoWithdrawn",
      "discriminator": [
        246,
        82,
        239,
        174,
        143,
        166,
        132,
        95
      ]
    },
    {
      "name": "managerAdded",
      "discriminator": [
        247,
        109,
        115,
        63,
        146,
        116,
        41,
        135
      ]
    },
    {
      "name": "managerFeeClaimed",
      "discriminator": [
        242,
        234,
        59,
        70,
        44,
        77,
        41,
        66
      ]
    },
    {
      "name": "managerPromoted",
      "discriminator": [
        242,
        211,
        90,
        183,
        186,
        146,
        173,
        234
      ]
    },
    {
      "name": "managerRemoved",
      "discriminator": [
        66,
        207,
        129,
        195,
        19,
        142,
        75,
        244
      ]
    },
    {
      "name": "meteoraDlmmFeeClaimed",
      "discriminator": [
        164,
        135,
        44,
        23,
        232,
        212,
        45,
        232
      ]
    },
    {
      "name": "meteoraDlmmLimitOrderCancelled",
      "discriminator": [
        59,
        210,
        136,
        124,
        17,
        22,
        252,
        114
      ]
    },
    {
      "name": "meteoraDlmmLimitOrderPlaced",
      "discriminator": [
        4,
        224,
        252,
        93,
        230,
        241,
        100,
        125
      ]
    },
    {
      "name": "meteoraDlmmLiquidityAdded",
      "discriminator": [
        93,
        143,
        20,
        62,
        126,
        36,
        99,
        25
      ]
    },
    {
      "name": "meteoraDlmmLiquidityRemoved",
      "discriminator": [
        2,
        49,
        227,
        227,
        123,
        30,
        243,
        144
      ]
    },
    {
      "name": "meteoraDlmmProDelegateSet",
      "discriminator": [
        85,
        209,
        99,
        82,
        248,
        116,
        118,
        79
      ]
    },
    {
      "name": "meteoraDlmmProRewardClaimed",
      "discriminator": [
        61,
        194,
        187,
        122,
        204,
        44,
        201,
        204
      ]
    },
    {
      "name": "meteoraDlmmProSwapped",
      "discriminator": [
        86,
        34,
        102,
        50,
        31,
        210,
        216,
        115
      ]
    },
    {
      "name": "navUpdated",
      "discriminator": [
        182,
        153,
        142,
        26,
        205,
        24,
        110,
        154
      ]
    },
    {
      "name": "phoenixCanonicalUnwrapped",
      "discriminator": [
        90,
        253,
        38,
        130,
        85,
        106,
        175,
        33
      ]
    },
    {
      "name": "phoenixCollateralTransferred",
      "discriminator": [
        228,
        71,
        90,
        33,
        191,
        128,
        135,
        33
      ]
    },
    {
      "name": "phoenixConditionalOrderCancelled",
      "discriminator": [
        69,
        50,
        191,
        13,
        7,
        3,
        16,
        239
      ]
    },
    {
      "name": "phoenixConditionalOrderPlaced",
      "discriminator": [
        186,
        62,
        232,
        49,
        47,
        204,
        237,
        183
      ]
    },
    {
      "name": "phoenixFundsDeposited",
      "discriminator": [
        80,
        131,
        176,
        205,
        95,
        73,
        214,
        160
      ]
    },
    {
      "name": "phoenixFundsWithdrawn",
      "discriminator": [
        203,
        20,
        23,
        229,
        110,
        134,
        107,
        177
      ]
    },
    {
      "name": "phoenixOrderPlaced",
      "discriminator": [
        43,
        72,
        61,
        3,
        37,
        13,
        161,
        167
      ]
    },
    {
      "name": "phoenixOrdersCancelled",
      "discriminator": [
        187,
        145,
        42,
        94,
        233,
        165,
        91,
        189
      ]
    },
    {
      "name": "platformFeeClaimed",
      "discriminator": [
        11,
        13,
        236,
        247,
        101,
        255,
        94,
        243
      ]
    },
    {
      "name": "protocolPaused",
      "discriminator": [
        35,
        111,
        245,
        138,
        237,
        199,
        79,
        223
      ]
    },
    {
      "name": "shareMetadataCreated",
      "discriminator": [
        116,
        182,
        188,
        71,
        238,
        139,
        8,
        194
      ]
    },
    {
      "name": "shareMetadataUpdated",
      "discriminator": [
        108,
        76,
        245,
        49,
        8,
        102,
        210,
        141
      ]
    },
    {
      "name": "shareSupplyMigrated",
      "discriminator": [
        255,
        59,
        62,
        198,
        138,
        161,
        231,
        81
      ]
    },
    {
      "name": "strategyClosed",
      "discriminator": [
        168,
        163,
        135,
        255,
        218,
        189,
        204,
        196
      ]
    },
    {
      "name": "strategyInitialized",
      "discriminator": [
        154,
        42,
        211,
        241,
        56,
        30,
        246,
        99
      ]
    },
    {
      "name": "swapAuthoritySwept",
      "discriminator": [
        216,
        39,
        38,
        135,
        213,
        237,
        158,
        1
      ]
    },
    {
      "name": "vaultClosed",
      "discriminator": [
        238,
        129,
        38,
        228,
        227,
        118,
        249,
        215
      ]
    },
    {
      "name": "vaultForgivenessUpdated",
      "discriminator": [
        121,
        173,
        248,
        34,
        13,
        249,
        163,
        56
      ]
    },
    {
      "name": "vaultInitialized",
      "discriminator": [
        180,
        43,
        207,
        2,
        18,
        71,
        3,
        75
      ]
    },
    {
      "name": "vaultUpdated",
      "discriminator": [
        93,
        187,
        145,
        216,
        134,
        201,
        3,
        105
      ]
    },
    {
      "name": "vaultWentLive",
      "discriminator": [
        44,
        209,
        251,
        117,
        62,
        49,
        137,
        219
      ]
    },
    {
      "name": "withdrawalApproved",
      "discriminator": [
        118,
        139,
        166,
        230,
        81,
        241,
        215,
        154
      ]
    },
    {
      "name": "withdrawalCancelled",
      "discriminator": [
        119,
        175,
        207,
        80,
        186,
        237,
        229,
        9
      ]
    },
    {
      "name": "withdrawalRejected",
      "discriminator": [
        44,
        169,
        123,
        79,
        197,
        74,
        90,
        230
      ]
    },
    {
      "name": "withdrawalRequested",
      "discriminator": [
        75,
        207,
        21,
        12,
        160,
        102,
        150,
        55
      ]
    },
    {
      "name": "withdrawalResolved",
      "discriminator": [
        202,
        37,
        47,
        142,
        92,
        145,
        146,
        145
      ]
    }
  ],
  "errors": [
    {
      "code": 6000,
      "name": "invalidProgramId",
      "msg": "Invalid Program"
    },
    {
      "code": 6001,
      "name": "invalidPubkey",
      "msg": "Pubkey cannot be the default pubkey"
    },
    {
      "code": 6002,
      "name": "invalidTransferAmount",
      "msg": "Transfer amount must be greater than zero"
    },
    {
      "code": 6003,
      "name": "mathOverflow",
      "msg": "Math overflow"
    },
    {
      "code": 6004,
      "name": "conversionFailed",
      "msg": "Math conversion failed"
    },
    {
      "code": 6005,
      "name": "invalidBasisPoints",
      "msg": "Basis points cannot exceed 10,000"
    },
    {
      "code": 6006,
      "name": "invalidRemainingAccounts",
      "msg": "Invalid amount of remaining accounts passed"
    },
    {
      "code": 6007,
      "name": "invalidInstructionData",
      "msg": "Instruction data is malformed"
    },
    {
      "code": 6008,
      "name": "invalidMinimumAmount",
      "msg": "Minimum deposit and withdrawal amounts must be greater than zero"
    },
    {
      "code": 6009,
      "name": "invalidTokenAccountMint",
      "msg": "Invalid Token Account Mint"
    },
    {
      "code": 6010,
      "name": "invalidTokenAccountOwner",
      "msg": "Invalid Token Account Owner"
    },
    {
      "code": 6011,
      "name": "insufficientFunds",
      "msg": "Insufficient funds"
    },
    {
      "code": 6012,
      "name": "invalidTokenProgram",
      "msg": "Token program is not a supported SPL token program"
    },
    {
      "code": 6013,
      "name": "invalidConfig",
      "msg": "Config address does not match"
    },
    {
      "code": 6014,
      "name": "invalidConfigVersion",
      "msg": "Config layout is not the expected version for this migration"
    },
    {
      "code": 6015,
      "name": "invalidAdmin",
      "msg": "Admin does not match"
    },
    {
      "code": 6016,
      "name": "invalidNavUpdater",
      "msg": "NAV updater does not match"
    },
    {
      "code": 6017,
      "name": "invalidTreasuryAuthority",
      "msg": "Treasury authority does not match"
    },
    {
      "code": 6018,
      "name": "invalidGuardian",
      "msg": "Guardian does not match"
    },
    {
      "code": 6019,
      "name": "invalidPendingAdmin",
      "msg": "Signer is not the pending admin"
    },
    {
      "code": 6020,
      "name": "protocolNotOperational",
      "msg": "Protocol is paused or in reduce-only status"
    },
    {
      "code": 6021,
      "name": "protocolNotWithdrawable",
      "msg": "Protocol is not in a withdrawable status"
    },
    {
      "code": 6022,
      "name": "invalidManager",
      "msg": "Manager address does not match"
    },
    {
      "code": 6023,
      "name": "invalidManagerAuthority",
      "msg": "Manager authority does not match"
    },
    {
      "code": 6024,
      "name": "invalidVault",
      "msg": "Vault address does not match"
    },
    {
      "code": 6025,
      "name": "invalidVaultAuthority",
      "msg": "Vault authority does not match"
    },
    {
      "code": 6026,
      "name": "vaultNotOperational",
      "msg": "Vault is paused or in reduce-only status"
    },
    {
      "code": 6027,
      "name": "vaultNotWithdrawable",
      "msg": "Vault is not in a withdrawable status"
    },
    {
      "code": 6028,
      "name": "depositCapReached",
      "msg": "Deposit cap for the vault has been reached"
    },
    {
      "code": 6029,
      "name": "invalidDepositMint",
      "msg": "Deposit mint does not match"
    },
    {
      "code": 6030,
      "name": "invalidShareMint",
      "msg": "Share mint does not match"
    },
    {
      "code": 6031,
      "name": "vaultHasOutstandingShares",
      "msg": "Vault cannot be closed until all shares are redeemed"
    },
    {
      "code": 6032,
      "name": "vaultHasPendingRequests",
      "msg": "Vault cannot be closed until all pending requests are resolved"
    },
    {
      "code": 6033,
      "name": "vaultHasUnclaimedFees",
      "msg": "Vault cannot be closed until all fee shares are claimed"
    },
    {
      "code": 6034,
      "name": "vaultHasOpenStrategies",
      "msg": "Vault cannot be closed until all strategies are closed"
    },
    {
      "code": 6035,
      "name": "vaultHasAssets",
      "msg": "Vault cannot be closed until its total assets are zero"
    },
    {
      "code": 6036,
      "name": "invalidSharesAmount",
      "msg": "Shares amount must be greater than zero"
    },
    {
      "code": 6037,
      "name": "noFeeToClaim",
      "msg": "Unclaimed fee shares is 0"
    },
    {
      "code": 6038,
      "name": "invalidDepositMintExtension",
      "msg": "Deposit mint has a Token-2022 extension the vault does not support"
    },
    {
      "code": 6039,
      "name": "vaultNavIsZero",
      "msg": "Vault NAV is zero, deposits are closed until NAV is restored"
    },
    {
      "code": 6040,
      "name": "depositBelowMinimum",
      "msg": "Deposit is below the vault minimum"
    },
    {
      "code": 6041,
      "name": "withdrawalBelowMinimum",
      "msg": "Withdrawal is below the vault minimum and is not the full share balance"
    },
    {
      "code": 6042,
      "name": "navAlreadyUpdatedThisEpoch",
      "msg": "NAV has already been updated for the current epoch"
    },
    {
      "code": 6043,
      "name": "feeExceedsTotalAssets",
      "msg": "Total fee cannot exceed total assets"
    },
    {
      "code": 6044,
      "name": "navDeviationExceeded",
      "msg": "NAV change exceeds the max deviation allowed per update"
    },
    {
      "code": 6045,
      "name": "totalAssetsBelowIdleBalance",
      "msg": "Total assets cannot be lower than the vault's idle balance"
    },
    {
      "code": 6046,
      "name": "epochOutflowCapReached",
      "msg": "Withdrawals resolved this epoch have reached the outflow cap"
    },
    {
      "code": 6047,
      "name": "invalidRequest",
      "msg": "Request address does not match"
    },
    {
      "code": 6048,
      "name": "invalidRequestAuthority",
      "msg": "Request authority does not match"
    },
    {
      "code": 6049,
      "name": "invalidRequestVault",
      "msg": "Request vault does not match"
    },
    {
      "code": 6050,
      "name": "pendingRequestNotResolved",
      "msg": "A request from a previous epoch is pending resolution"
    },
    {
      "code": 6051,
      "name": "requestNotResolvable",
      "msg": "Request cannot be resolved until NAV is updated in a later epoch, or while the current epoch's NAV is pending"
    },
    {
      "code": 6052,
      "name": "requestNotCancellable",
      "msg": "Request can no longer be cancelled, it must be resolved"
    },
    {
      "code": 6053,
      "name": "zeroSharesMinted",
      "msg": "Deposit is too small to mint any shares at the current NAV"
    },
    {
      "code": 6054,
      "name": "invalidStrategy",
      "msg": "Strategy address does not match"
    },
    {
      "code": 6055,
      "name": "invalidStrategyType",
      "msg": "Strategy type is invalid for this operation"
    },
    {
      "code": 6056,
      "name": "invalidTargetMint",
      "msg": "Target mint does not match strategy target mint"
    },
    {
      "code": 6057,
      "name": "invalidStrategyMint",
      "msg": "Strategy mint cannot be the vault deposit or share mint"
    },
    {
      "code": 6058,
      "name": "invalidTargetMintTokenAccount",
      "msg": "Target mint of token account does not match"
    },
    {
      "code": 6059,
      "name": "invalidSwapMints",
      "msg": "Source and destination mint of a swap must differ"
    },
    {
      "code": 6060,
      "name": "slippageExceedsCap",
      "msg": "Swap slippage exceeds the protocol maximum"
    },
    {
      "code": 6061,
      "name": "swapOutputBelowMinimum",
      "msg": "Swap moved less than the quote and slippage cap allow"
    },
    {
      "code": 6062,
      "name": "invalidPosition",
      "msg": "Position address does not match"
    },
    {
      "code": 6063,
      "name": "vaultDepositPaused",
      "msg": "Vault deposits are paused by the manager"
    },
    {
      "code": 6064,
      "name": "vaultWithdrawalPaused",
      "msg": "Vault withdrawals are paused by the manager"
    },
    {
      "code": 6065,
      "name": "invalidPhoenixDepositMint",
      "msg": "Phoenix strategies refuse the Phoenix canonical token as deposit mint"
    },
    {
      "code": 6066,
      "name": "invalidPhoenixTrader",
      "msg": "Trader account does not match the strategy"
    },
    {
      "code": 6067,
      "name": "invalidPhoenixAccount",
      "msg": "Phoenix account does not match the global configuration"
    },
    {
      "code": 6068,
      "name": "invalidPhoenixRemainingAccounts",
      "msg": "Phoenix trader index accounts are malformed"
    },
    {
      "code": 6069,
      "name": "phoenixTraderNotReady",
      "msg": "Phoenix trader has not been onboarded"
    },
    {
      "code": 6070,
      "name": "phoenixAmountMismatch",
      "msg": "Token movement did not match the requested amount"
    },
    {
      "code": 6071,
      "name": "phoenixReturnDataInvalid",
      "msg": "Phoenix return data is missing or malformed"
    },
    {
      "code": 6072,
      "name": "phoenixAccountLiquidatable",
      "msg": "Order left the Phoenix account liquidatable"
    },
    {
      "code": 6073,
      "name": "phoenixOrderUnderfilled",
      "msg": "Order filled less than the requested minimum"
    },
    {
      "code": 6074,
      "name": "phoenixStrategyNotEmpty",
      "msg": "Phoenix strategy still holds collateral, positions or a queued withdrawal"
    },
    {
      "code": 6075,
      "name": "invalidPositionBinRange",
      "msg": "Position bin range is outside the supported bounds"
    },
    {
      "code": 6076,
      "name": "pairStrategyMissing",
      "msg": "Pair mint has no Jupiter strategy, initialize one for it first"
    },
    {
      "code": 6077,
      "name": "invalidPairStrategy",
      "msg": "Pair strategy does not track this pair mint"
    },
    {
      "code": 6078,
      "name": "invalidLimitOrder",
      "msg": "Limit order address does not match"
    },
    {
      "code": 6079,
      "name": "limitOrderNotEmpty",
      "msg": "Limit order still holds funds, cancel it first"
    },
    {
      "code": 6080,
      "name": "invalidPhoenixConditionalOrder",
      "msg": "Phoenix conditional order has no trigger or an invalid size"
    },
    {
      "code": 6081,
      "name": "swapAuthorityHoldsSol",
      "msg": "Swap left SOL on the swap authority that neither swap mint can hold"
    },
    {
      "code": 6082,
      "name": "strategyTokenAccountNotEmpty",
      "msg": "Strategy token account still holds a balance, swap it out first"
    },
    {
      "code": 6083,
      "name": "invalidDelegate",
      "msg": "Delegate does not belong to this vault or signer"
    },
    {
      "code": 6084,
      "name": "delegatePermissionDenied",
      "msg": "Delegate lacks the permission for this instruction"
    },
    {
      "code": 6085,
      "name": "delegateExpired",
      "msg": "Delegate has expired"
    },
    {
      "code": 6086,
      "name": "invalidDelegatePermissions",
      "msg": "Delegate permissions must be a non-empty set of known groups"
    },
    {
      "code": 6087,
      "name": "invalidDelegateExpiry",
      "msg": "Delegate expiry must be zero or in the future"
    },
    {
      "code": 6088,
      "name": "vaultHasDelegates",
      "msg": "Vault still has delegates, remove them first"
    },
    {
      "code": 6089,
      "name": "invalidRejecter",
      "msg": "Signer is neither the config admin nor the vault authority"
    },
    {
      "code": 6090,
      "name": "requestNotApproved",
      "msg": "Request needs the vault manager's approval before it can resolve"
    },
    {
      "code": 6091,
      "name": "approvedAmountMismatch",
      "msg": "Request amount changed since it was reviewed"
    },
    {
      "code": 6092,
      "name": "vaultIsChild",
      "msg": "Instruction is not available on an escrow"
    },
    {
      "code": 6093,
      "name": "vaultHasChildren",
      "msg": "Vault still has escrows, close them first"
    },
    {
      "code": 6094,
      "name": "invalidParentVault",
      "msg": "Escrow does not belong to this vault"
    },
    {
      "code": 6095,
      "name": "maxChildVaultsReached",
      "msg": "Vault already has the maximum number of escrows"
    },
    {
      "code": 6096,
      "name": "childVaultNotEmpty",
      "msg": "Escrow still holds tokens, transfer or swap them first"
    },
    {
      "code": 6097,
      "name": "usdcTokenAccountRequired",
      "msg": "Escrow USDC token account is required when the deposit mint is not USDC"
    },
    {
      "code": 6098,
      "name": "swapAuthorityAccountEmpty",
      "msg": "Swap authority account holds nothing to sweep"
    },
    {
      "code": 6099,
      "name": "escrowTransferToSelf",
      "msg": "Transfer source and destination must be different vaults"
    },
    {
      "code": 6100,
      "name": "vaultInSelection",
      "msg": "Vault is in selection, only its manager can deposit"
    },
    {
      "code": 6101,
      "name": "shareSupplyMismatch",
      "msg": "Share mint supply is above the vault's share supply"
    },
    {
      "code": 6102,
      "name": "shareSupplyMigrationNotAllowed",
      "msg": "Share supply can only be migrated once, on a vault holding shares"
    },
    {
      "code": 6103,
      "name": "recoverAmountZero",
      "msg": "Recovery amount must be above zero"
    },
    {
      "code": 6104,
      "name": "recoverAmountExceedsBurned",
      "msg": "Recovery amount exceeds the burned shares"
    },
    {
      "code": 6105,
      "name": "managerNotPromoted",
      "msg": "Manager has not been promoted out of selection"
    },
    {
      "code": 6106,
      "name": "vaultFrozen",
      "msg": "Vault is frozen, only its rescue delegate can act"
    },
    {
      "code": 6107,
      "name": "rescueDelegateInactive",
      "msg": "Rescue delegate acts only while the vault is frozen"
    },
    {
      "code": 6108,
      "name": "rescueDelegateProtected",
      "msg": "Rescue delegate is managed by the config admin"
    },
    {
      "code": 6109,
      "name": "guardianCannotLoosen",
      "msg": "Guardian can only tighten a vault's status and flags"
    },
    {
      "code": 6110,
      "name": "invalidPoolMint",
      "msg": "Token mint does not match the DLMM Pro pool"
    },
    {
      "code": 6111,
      "name": "positionNotEmpty",
      "msg": "Position still holds liquidity, remove it first"
    },
    {
      "code": 6112,
      "name": "invalidDlmmProDelegate",
      "msg": "DLMM Pro delegate needs a wallet and allowed permissions, or neither to revoke"
    },
    {
      "code": 6113,
      "name": "invalidKaminoObligation",
      "msg": "Kamino obligation does not match the vault, market or strategy"
    },
    {
      "code": 6114,
      "name": "invalidKaminoUserMetadata",
      "msg": "Kamino user metadata does not match the vault"
    },
    {
      "code": 6115,
      "name": "kaminoObligationNotEmpty",
      "msg": "Kamino obligation still holds collateral or debt"
    },
    {
      "code": 6116,
      "name": "invalidAuthorityTransfer",
      "msg": "Authority transfer account does not match the vault"
    },
    {
      "code": 6117,
      "name": "invalidNewAuthority",
      "msg": "New vault authority must be set and differ from the current one"
    },
    {
      "code": 6118,
      "name": "authorityTransferMismatch",
      "msg": "Authority transfer names a different wallet than the one being approved"
    },
    {
      "code": 6119,
      "name": "authorityTransferNotApproved",
      "msg": "Authority transfer has not been approved by the admin"
    },
    {
      "code": 6120,
      "name": "childVaultsMismatch",
      "msg": "Every child escrow of the vault must be passed exactly once"
    },
    {
      "code": 6121,
      "name": "invalidPhoenixChildIndex",
      "msg": "Phoenix child index must be 1 to 100"
    },
    {
      "code": 6122,
      "name": "phoenixSweepIncomplete",
      "msg": "Phoenix child still holds collateral after the sweep"
    },
    {
      "code": 6123,
      "name": "phoenixConditionalOrderArmed",
      "msg": "Phoenix conditional order is still armed, cancel it first"
    },
    {
      "code": 6124,
      "name": "invalidKaminoWithdrawTicket",
      "msg": "Account is not a Kamino withdraw ticket"
    },
    {
      "code": 6125,
      "name": "kaminoQueueEmpty",
      "msg": "Kamino queue authority holds nothing to sweep"
    }
  ],
  "types": [
    {
      "name": "accountsType",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "transferHookX"
          },
          {
            "name": "transferHookY"
          },
          {
            "name": "transferHookReward"
          },
          {
            "name": "transferHookMultiReward",
            "fields": [
              "u8"
            ]
          },
          {
            "name": "transferHookReferral"
          }
        ]
      }
    },
    {
      "name": "addLiquidityByWeightParameters",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "maxAmountX",
            "type": "u64"
          },
          {
            "name": "maxAmountY",
            "type": "u64"
          },
          {
            "name": "expectedLayoutVersion",
            "type": {
              "option": "u16"
            }
          },
          {
            "name": "bitmap",
            "type": "u64"
          },
          {
            "name": "multiplier",
            "type": "u128"
          },
          {
            "name": "liquidities",
            "type": "bytes"
          }
        ]
      }
    },
    {
      "name": "addLiquidityImbalanceParameters",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "maxAmountX",
            "type": {
              "option": "u64"
            }
          },
          {
            "name": "maxAmountY",
            "type": {
              "option": "u64"
            }
          },
          {
            "name": "slippage",
            "type": {
              "defined": {
                "name": "addLiquidityImbalanceSlippage"
              }
            }
          },
          {
            "name": "expectedLayoutVersion",
            "type": {
              "option": "u16"
            }
          },
          {
            "name": "index",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "addLiquidityImbalanceSlippage",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "sqrtPriceSlippage",
            "type": {
              "option": {
                "defined": {
                  "name": "sqrtPriceSlippage"
                }
              }
            }
          },
          {
            "name": "minLiquidity",
            "type": {
              "option": "u128"
            }
          }
        ]
      }
    },
    {
      "name": "adminAccepted",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "previousAdmin",
            "type": "pubkey"
          },
          {
            "name": "admin",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "adminNominated",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "admin",
            "type": "pubkey"
          },
          {
            "name": "pendingAdmin",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "authorityTransfer",
      "docs": [
        "Pending move of a vault, and its escrows, to `new_authority`. Filed by the vault authority,",
        "approved by the config admin, completed when `new_authority` signs `authority_transfer_accept`."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "newAuthority",
            "docs": [
              "Wallet the vault moves to, the only signer that can accept."
            ],
            "type": "pubkey"
          },
          {
            "name": "payer",
            "docs": [
              "Paid the rent, gets it back when the request is accepted or rejected."
            ],
            "type": "pubkey"
          },
          {
            "name": "requestedAt",
            "type": "i64"
          },
          {
            "name": "approvedAt",
            "docs": [
              "Zero while not approved."
            ],
            "type": "i64"
          },
          {
            "name": "approved",
            "docs": [
              "Nonzero once the admin approved this exact `new_authority`."
            ],
            "type": "u8"
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "reserved",
            "docs": [
              "Reserved for future fields."
            ],
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          }
        ]
      }
    },
    {
      "name": "authorityTransferApproved",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "newAuthority",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "authorityTransferRejected",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "newAuthority",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "authorityTransferRequested",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "newAuthority",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "authorityTransferred",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "previousAuthority",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "baseFeeConfig",
      "serialization": "bytemuck",
      "repr": {
        "kind": "c"
      },
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "baseFeeMode",
            "type": "u8"
          },
          {
            "name": "data",
            "type": {
              "array": [
                "u8",
                31
              ]
            }
          }
        ]
      }
    },
    {
      "name": "binLimitOrderAmount",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "id",
            "type": "i32"
          },
          {
            "name": "amount",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "burnedSharesRecovered",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "admin",
            "type": "pubkey"
          },
          {
            "name": "recipient",
            "type": "pubkey"
          },
          {
            "name": "shares",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "cancelLimitOrderParameters",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "tickIds",
            "type": {
              "vec": "i32"
            }
          },
          {
            "name": "minAmountX",
            "type": "u64"
          },
          {
            "name": "minAmountY",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "candidateAdded",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "config",
      "serialization": "bytemuck",
      "repr": {
        "kind": "c"
      },
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "admin",
            "docs": [
              "Authority allowed to update config parameters and remove managers from the whitelist."
            ],
            "type": "pubkey"
          },
          {
            "name": "navUpdater",
            "docs": [
              "Authority allowed to post vault NAV updates."
            ],
            "type": "pubkey"
          },
          {
            "name": "treasuryAuthority",
            "docs": [
              "Authority allowed to claim platform fee shares."
            ],
            "type": "pubkey"
          },
          {
            "name": "guardian",
            "docs": [
              "Authority allowed to pause the protocol and add managers to the whitelist, and nothing else."
            ],
            "type": "pubkey"
          },
          {
            "name": "nextVaultId",
            "docs": [
              "Vault ID, increments with each new vault."
            ],
            "type": "u64"
          },
          {
            "name": "platformPerformanceFeeBps",
            "docs": [
              "Share of the manager performance fee that goes to the platform, denoted in basis points."
            ],
            "type": "u16"
          },
          {
            "name": "platformManagementFeeBps",
            "docs": [
              "Annualized fee taken on total assets that goes to the platform, denoted in basis points."
            ],
            "type": "u16"
          },
          {
            "name": "maxNavDeviationBps",
            "docs": [
              "Max NAV per share change accepted from the updater in a single update, denoted in basis points."
            ],
            "type": "u16"
          },
          {
            "name": "maxEpochOutflowBps",
            "docs": [
              "Max share of total assets that withdrawals can pay out per epoch, denoted in basis points."
            ],
            "type": "u16"
          },
          {
            "name": "status",
            "docs": [
              "Determines operational status of the protocol."
            ],
            "type": {
              "defined": {
                "name": "protocolStatus"
              }
            }
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "padding0",
            "type": {
              "array": [
                "u8",
                6
              ]
            }
          },
          {
            "name": "version",
            "docs": [
              "Layout version, see [CONFIG_VERSION]."
            ],
            "type": "u8"
          },
          {
            "name": "padding1",
            "type": {
              "array": [
                "u8",
                7
              ]
            }
          },
          {
            "name": "pendingAdmin",
            "docs": [
              "Admin nominated through `config_update`, becomes admin once it signs `admin_accept`. Default pubkey when none."
            ],
            "type": "pubkey"
          },
          {
            "name": "maxSlippageBps",
            "docs": [
              "Max slippage accepted on a routed swap, denoted in basis points. Zero means [DEFAULT_MAX_SLIPPAGE_BPS]."
            ],
            "type": "u16"
          },
          {
            "name": "padding2",
            "type": {
              "array": [
                "u8",
                6
              ]
            }
          },
          {
            "name": "reserve",
            "type": {
              "array": [
                "u64",
                18
              ]
            }
          }
        ]
      }
    },
    {
      "name": "configInitializeArgs",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "navUpdater",
            "type": "pubkey"
          },
          {
            "name": "treasuryAuthority",
            "type": "pubkey"
          },
          {
            "name": "guardian",
            "type": "pubkey"
          },
          {
            "name": "platformPerformanceFeeBps",
            "type": "u16"
          },
          {
            "name": "platformManagementFeeBps",
            "type": "u16"
          },
          {
            "name": "maxNavDeviationBps",
            "type": "u16"
          },
          {
            "name": "maxEpochOutflowBps",
            "type": "u16"
          },
          {
            "name": "maxSlippageBps",
            "type": "u16"
          }
        ]
      }
    },
    {
      "name": "configInitialized",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "admin",
            "type": "pubkey"
          },
          {
            "name": "navUpdater",
            "type": "pubkey"
          },
          {
            "name": "treasuryAuthority",
            "type": "pubkey"
          },
          {
            "name": "guardian",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "configMigrated",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "version",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "configUpdateArgs",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "pendingAdmin",
            "type": {
              "option": "pubkey"
            }
          },
          {
            "name": "navUpdater",
            "type": {
              "option": "pubkey"
            }
          },
          {
            "name": "treasuryAuthority",
            "type": {
              "option": "pubkey"
            }
          },
          {
            "name": "guardian",
            "type": {
              "option": "pubkey"
            }
          },
          {
            "name": "platformPerformanceFeeBps",
            "type": {
              "option": "u16"
            }
          },
          {
            "name": "platformManagementFeeBps",
            "type": {
              "option": "u16"
            }
          },
          {
            "name": "maxNavDeviationBps",
            "type": {
              "option": "u16"
            }
          },
          {
            "name": "maxEpochOutflowBps",
            "type": {
              "option": "u16"
            }
          },
          {
            "name": "maxSlippageBps",
            "type": {
              "option": "u16"
            }
          },
          {
            "name": "status",
            "type": {
              "option": {
                "defined": {
                  "name": "protocolStatus"
                }
              }
            }
          }
        ]
      }
    },
    {
      "name": "configUpdateVaultStatusArgs",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "status",
            "type": {
              "option": {
                "defined": {
                  "name": "vaultStatus"
                }
              }
            }
          },
          {
            "name": "depositPaused",
            "type": {
              "option": "bool"
            }
          },
          {
            "name": "withdrawalPaused",
            "type": {
              "option": "bool"
            }
          },
          {
            "name": "approvalRequired",
            "type": {
              "option": "bool"
            }
          }
        ]
      }
    },
    {
      "name": "configUpdated",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "admin",
            "type": "pubkey"
          },
          {
            "name": "navUpdater",
            "type": "pubkey"
          },
          {
            "name": "treasuryAuthority",
            "type": "pubkey"
          },
          {
            "name": "guardian",
            "type": "pubkey"
          },
          {
            "name": "platformPerformanceFeeBps",
            "type": "u16"
          },
          {
            "name": "platformManagementFeeBps",
            "type": "u16"
          },
          {
            "name": "maxNavDeviationBps",
            "type": "u16"
          },
          {
            "name": "maxEpochOutflowBps",
            "type": "u16"
          },
          {
            "name": "maxSlippageBps",
            "type": "u16"
          },
          {
            "name": "status",
            "type": {
              "defined": {
                "name": "protocolStatus"
              }
            }
          }
        ]
      }
    },
    {
      "name": "delegate",
      "docs": [
        "Lets `authority` run the vault operations in `permissions` on behalf of the vault authority.",
        "Created, updated and closed by the vault authority."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "docs": [
              "Vault this delegate acts for."
            ],
            "type": "pubkey"
          },
          {
            "name": "authority",
            "docs": [
              "Wallet allowed to sign as the delegate."
            ],
            "type": "pubkey"
          },
          {
            "name": "permissions",
            "docs": [
              "Bitmask of `DELEGATE_*` permission groups."
            ],
            "type": "u64"
          },
          {
            "name": "expiresAt",
            "docs": [
              "Unix timestamp from which the delegate stops working, zero means it never expires."
            ],
            "type": "i64"
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "reserved",
            "docs": [
              "Reserved for per-delegate policy fields."
            ],
            "type": {
              "array": [
                "u8",
                128
              ]
            }
          }
        ]
      }
    },
    {
      "name": "delegateAdded",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "permissions",
            "type": "u64"
          },
          {
            "name": "expiresAt",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "delegateRemoved",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "delegateUpdated",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "permissions",
            "type": "u64"
          },
          {
            "name": "expiresAt",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "depositApproved",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "depositCancelled",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "depositRejected",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "depositRequest",
      "docs": [
        "Pending deposit, resolvable once the vault NAV is updated in a later epoch."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "docs": [
              "Authority of the request, receives the minted shares."
            ],
            "type": "pubkey"
          },
          {
            "name": "vault",
            "docs": [
              "The vault this request is for."
            ],
            "type": "pubkey"
          },
          {
            "name": "amount",
            "docs": [
              "Deposit mint amount held in the vault's deposit escrow."
            ],
            "type": "u64"
          },
          {
            "name": "epoch",
            "docs": [
              "Epoch the request was made in."
            ],
            "type": "u64"
          },
          {
            "name": "createdTs",
            "docs": [
              "Timestamp the request was created."
            ],
            "type": "i64"
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "rentEscrow",
            "docs": [
              "Lamports held above this account's own rent, earmarked for the payout token account created",
              "at settlement. Refunded with the rent when the request closes."
            ],
            "type": "u64"
          },
          {
            "name": "approved",
            "docs": [
              "Nonzero once the vault authority approved this request at its current amount."
            ],
            "type": "u8"
          },
          {
            "name": "reserved",
            "docs": [
              "Reserved for future fields."
            ],
            "type": {
              "array": [
                "u8",
                23
              ]
            }
          }
        ]
      }
    },
    {
      "name": "depositRequested",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "pendingAmount",
            "type": "u64"
          },
          {
            "name": "epoch",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "depositResolved",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "shares",
            "type": "u64"
          },
          {
            "name": "navPerShare",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "dlmmProHook",
      "docs": [
        "Transfer hook accounts of a token, in DLMM Pro's order."
      ],
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "transferHookX"
          },
          {
            "name": "transferHookY"
          },
          {
            "name": "transferHookReferral"
          },
          {
            "name": "transferHookReward"
          }
        ]
      }
    },
    {
      "name": "dlmmProHookSlice",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "accountsType",
            "type": {
              "defined": {
                "name": "dlmmProHook"
              }
            }
          },
          {
            "name": "length",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "dlmmProRemainingAccounts",
      "docs": [
        "DLMM Pro's `RemainingAccountsInfo` under its own name: the DLMM IDL already has a type of that",
        "name, and a second one would rename the existing type in this program's IDL."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "slices",
            "type": {
              "vec": {
                "defined": {
                  "name": "dlmmProHookSlice"
                }
              }
            }
          }
        ]
      }
    },
    {
      "name": "dynamicFeeConfig",
      "serialization": "bytemuck",
      "repr": {
        "kind": "c"
      },
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "maxVolatilityAccumulator",
            "type": "u32"
          },
          {
            "name": "variableFeeControl",
            "type": "u32"
          },
          {
            "name": "filterPeriod",
            "type": "u16"
          },
          {
            "name": "decayPeriod",
            "type": "u16"
          },
          {
            "name": "reductionFactor",
            "type": "u16"
          },
          {
            "name": "minDeltaTickForSignificantSwap",
            "type": "u16"
          },
          {
            "name": "initialized",
            "type": "u8"
          },
          {
            "name": "padding0",
            "type": {
              "array": [
                "u8",
                15
              ]
            }
          }
        ]
      }
    },
    {
      "name": "escrowClosed",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "parent",
            "type": "pubkey"
          },
          {
            "name": "child",
            "type": "pubkey"
          },
          {
            "name": "id",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "escrowCreateArgs",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "name",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          }
        ]
      }
    },
    {
      "name": "escrowCreated",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "parent",
            "type": "pubkey"
          },
          {
            "name": "child",
            "type": "pubkey"
          },
          {
            "name": "id",
            "type": "u64"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "depositMint",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "escrowDefunded",
      "docs": [
        "Emitted by the retired `escrow_defund`, kept so past logs still decode."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "parent",
            "type": "pubkey"
          },
          {
            "name": "child",
            "type": "pubkey"
          },
          {
            "name": "mint",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "escrowFunded",
      "docs": [
        "Emitted by the retired `escrow_fund`, kept so past logs still decode."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "parent",
            "type": "pubkey"
          },
          {
            "name": "child",
            "type": "pubkey"
          },
          {
            "name": "mint",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "escrowTransferred",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "parent",
            "type": "pubkey"
          },
          {
            "name": "source",
            "type": "pubkey"
          },
          {
            "name": "destination",
            "type": "pubkey"
          },
          {
            "name": "mint",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "feeConfig",
      "serialization": "bytemuck",
      "repr": {
        "kind": "c"
      },
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "baseFee",
            "type": {
              "defined": {
                "name": "baseFeeConfig"
              }
            }
          },
          {
            "name": "dynamicFee",
            "type": {
              "defined": {
                "name": "dynamicFeeConfig"
              }
            }
          }
        ]
      }
    },
    {
      "name": "feeInfo",
      "serialization": "bytemuck",
      "repr": {
        "kind": "c"
      },
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "feeXPerTokenComplete",
            "type": "u128"
          },
          {
            "name": "feeYPerTokenComplete",
            "type": "u128"
          },
          {
            "name": "feeXPending",
            "type": "u64"
          },
          {
            "name": "feeYPending",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "feeLimit",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "maxTransferFeeInputMintBps",
            "type": {
              "option": "u16"
            }
          },
          {
            "name": "maxTransferFeeOutputMintBps",
            "type": {
              "option": "u16"
            }
          },
          {
            "name": "maxTradingFeeNumerator",
            "type": {
              "option": "u64"
            }
          }
        ]
      }
    },
    {
      "name": "jupiterSwapped",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "sourceMint",
            "type": "pubkey"
          },
          {
            "name": "destinationMint",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "strategyId",
            "type": "u32"
          },
          {
            "name": "sourceSpent",
            "type": "u64"
          },
          {
            "name": "destinationReceived",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "kaminoBorrowed",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "obligation",
            "type": "pubkey"
          },
          {
            "name": "reserve",
            "type": "pubkey"
          },
          {
            "name": "mint",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "docs": [
              "Liquidity the vault received, net of the reserve's origination fee."
            ],
            "type": "u64"
          },
          {
            "name": "strategyId",
            "type": "u32"
          }
        ]
      }
    },
    {
      "name": "kaminoDeposited",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "obligation",
            "type": "pubkey"
          },
          {
            "name": "reserve",
            "type": "pubkey"
          },
          {
            "name": "mint",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "strategyId",
            "type": "u32"
          }
        ]
      }
    },
    {
      "name": "kaminoQueueSwept",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "mint",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "docs": [
              "Paid-out liquidity moved from the queue authority into the vault."
            ],
            "type": "u64"
          },
          {
            "name": "lamports",
            "docs": [
              "Rent refunded to the queue authority by closed tickets, returned to the vault authority."
            ],
            "type": "u64"
          },
          {
            "name": "sweeper",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "kaminoRepaid",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "obligation",
            "type": "pubkey"
          },
          {
            "name": "reserve",
            "type": "pubkey"
          },
          {
            "name": "mint",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "docs": [
              "Liquidity the vault paid."
            ],
            "type": "u64"
          },
          {
            "name": "strategyId",
            "type": "u32"
          }
        ]
      }
    },
    {
      "name": "kaminoRewardClaimed",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "obligation",
            "type": "pubkey"
          },
          {
            "name": "farmState",
            "type": "pubkey"
          },
          {
            "name": "rewardMint",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "strategyId",
            "type": "u32"
          }
        ]
      }
    },
    {
      "name": "kaminoWithdrawCancelled",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "obligation",
            "type": "pubkey"
          },
          {
            "name": "reserve",
            "type": "pubkey"
          },
          {
            "name": "ticket",
            "type": "pubkey"
          },
          {
            "name": "sequenceNumber",
            "type": "u64"
          },
          {
            "name": "collateralAmount",
            "docs": [
              "Reserve collateral tokens taken out of the queue and deposited back into the obligation."
            ],
            "type": "u64"
          },
          {
            "name": "strategyId",
            "type": "u32"
          }
        ]
      }
    },
    {
      "name": "kaminoWithdrawQueued",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "obligation",
            "type": "pubkey"
          },
          {
            "name": "reserve",
            "type": "pubkey"
          },
          {
            "name": "mint",
            "type": "pubkey"
          },
          {
            "name": "ticket",
            "docs": [
              "klend's ticket, owned by the vault's Kamino queue authority."
            ],
            "type": "pubkey"
          },
          {
            "name": "sequenceNumber",
            "type": "u64"
          },
          {
            "name": "collateralAmount",
            "docs": [
              "Reserve collateral tokens queued, what actually left the obligation."
            ],
            "type": "u64"
          },
          {
            "name": "obligationClosed",
            "docs": [
              "klend closes an obligation that is left without collateral and debt."
            ],
            "type": "bool"
          },
          {
            "name": "strategyId",
            "type": "u32"
          }
        ]
      }
    },
    {
      "name": "kaminoWithdrawn",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "obligation",
            "type": "pubkey"
          },
          {
            "name": "reserve",
            "type": "pubkey"
          },
          {
            "name": "mint",
            "type": "pubkey"
          },
          {
            "name": "collateralAmount",
            "docs": [
              "Reserve collateral tokens redeemed, as requested (`u64::MAX` withdraws everything)."
            ],
            "type": "u64"
          },
          {
            "name": "amount",
            "docs": [
              "Liquidity the vault received."
            ],
            "type": "u64"
          },
          {
            "name": "obligationClosed",
            "docs": [
              "klend closes an obligation that is left without collateral and debt."
            ],
            "type": "bool"
          },
          {
            "name": "strategyId",
            "type": "u32"
          }
        ]
      }
    },
    {
      "name": "lbPair",
      "serialization": "bytemuck",
      "repr": {
        "kind": "c"
      },
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "parameters",
            "type": {
              "defined": {
                "name": "staticParameters"
              }
            }
          },
          {
            "name": "vParameters",
            "type": {
              "defined": {
                "name": "variableParameters"
              }
            }
          },
          {
            "name": "bumpSeed",
            "type": {
              "array": [
                "u8",
                1
              ]
            }
          },
          {
            "name": "binStepSeed",
            "type": {
              "array": [
                "u8",
                2
              ]
            }
          },
          {
            "name": "pairType",
            "type": "u8"
          },
          {
            "name": "activeId",
            "type": "i32"
          },
          {
            "name": "binStep",
            "type": "u16"
          },
          {
            "name": "status",
            "type": "u8"
          },
          {
            "name": "requireBaseFactorSeed",
            "type": "u8"
          },
          {
            "name": "baseFactorSeed",
            "type": {
              "array": [
                "u8",
                2
              ]
            }
          },
          {
            "name": "activationType",
            "type": "u8"
          },
          {
            "name": "creatorPoolOnOffControl",
            "type": "u8"
          },
          {
            "name": "tokenXMint",
            "type": "pubkey"
          },
          {
            "name": "tokenYMint",
            "type": "pubkey"
          },
          {
            "name": "reserveX",
            "type": "pubkey"
          },
          {
            "name": "reserveY",
            "type": "pubkey"
          },
          {
            "name": "protocolFee",
            "type": {
              "defined": {
                "name": "protocolFee"
              }
            }
          },
          {
            "name": "padding1",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          },
          {
            "name": "rewardInfos",
            "type": {
              "array": [
                {
                  "defined": {
                    "name": "rewardInfo"
                  }
                },
                2
              ]
            }
          },
          {
            "name": "oracle",
            "type": "pubkey"
          },
          {
            "name": "binArrayBitmap",
            "type": {
              "array": [
                "u64",
                16
              ]
            }
          },
          {
            "name": "lastUpdatedAt",
            "type": "i64"
          },
          {
            "name": "padding2",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          },
          {
            "name": "preActivationSwapAddress",
            "type": "pubkey"
          },
          {
            "name": "baseKey",
            "type": "pubkey"
          },
          {
            "name": "activationPoint",
            "type": "u64"
          },
          {
            "name": "preActivationDuration",
            "type": "u64"
          },
          {
            "name": "padding3",
            "type": {
              "array": [
                "u8",
                8
              ]
            }
          },
          {
            "name": "padding4",
            "type": "u64"
          },
          {
            "name": "creator",
            "type": "pubkey"
          },
          {
            "name": "tokenMintXProgramFlag",
            "type": "u8"
          },
          {
            "name": "tokenMintYProgramFlag",
            "type": "u8"
          },
          {
            "name": "version",
            "type": "u8"
          },
          {
            "name": "reserved",
            "type": {
              "array": [
                "u8",
                21
              ]
            }
          }
        ]
      }
    },
    {
      "name": "liquidityParameterByStrategy",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "amountX",
            "type": "u64"
          },
          {
            "name": "amountY",
            "type": "u64"
          },
          {
            "name": "activeId",
            "type": "i32"
          },
          {
            "name": "maxActiveBinSlippage",
            "type": "i32"
          },
          {
            "name": "strategyParameters",
            "type": {
              "defined": {
                "name": "strategyParameters"
              }
            }
          }
        ]
      }
    },
    {
      "name": "manager",
      "docs": [
        "Whitelist entry allowing `authority` to create vaults. Created and closed by the config admin."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "docs": [
              "Authority allowed to create vaults."
            ],
            "type": "pubkey"
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "stage",
            "docs": [
              "[MANAGER_STAGE_PUBLIC] or [MANAGER_STAGE_SELECTION]. Copied onto each vault it creates.",
              "Taken from the first reserved byte, so managers created before it read as public."
            ],
            "type": "u8"
          },
          {
            "name": "reserved",
            "docs": [
              "Reserved for future fields."
            ],
            "type": {
              "array": [
                "u8",
                31
              ]
            }
          }
        ]
      }
    },
    {
      "name": "managerAdded",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "managerFeeClaimed",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "shares",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "managerPromoted",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "managerRemoved",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "meteoraDlmmAddLiquidityParams",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "liquidityParameter",
            "type": {
              "defined": {
                "name": "liquidityParameterByStrategy"
              }
            }
          },
          {
            "name": "remainingAccountsInfo",
            "type": {
              "defined": {
                "name": "remainingAccountsInfo"
              }
            }
          }
        ]
      }
    },
    {
      "name": "meteoraDlmmFeeClaimed",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "position",
            "type": "pubkey"
          },
          {
            "name": "amountX",
            "docs": [
              "Fees claimed into the vault."
            ],
            "type": "u64"
          },
          {
            "name": "amountY",
            "type": "u64"
          },
          {
            "name": "strategyId",
            "type": "u32"
          },
          {
            "name": "tokenXMint",
            "type": "pubkey"
          },
          {
            "name": "tokenYMint",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "meteoraDlmmLimitOrderCancelled",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "limitOrder",
            "type": "pubkey"
          },
          {
            "name": "strategyId",
            "type": "u32"
          },
          {
            "name": "tokenXMint",
            "type": "pubkey"
          },
          {
            "name": "tokenYMint",
            "type": "pubkey"
          },
          {
            "name": "amountXReceived",
            "type": "u64"
          },
          {
            "name": "amountYReceived",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "meteoraDlmmLimitOrderPlaced",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "limitOrder",
            "type": "pubkey"
          },
          {
            "name": "lbPair",
            "type": "pubkey"
          },
          {
            "name": "strategyId",
            "type": "u32"
          },
          {
            "name": "tokenMint",
            "type": "pubkey"
          },
          {
            "name": "isAskSide",
            "type": "bool"
          },
          {
            "name": "amountSpent",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "meteoraDlmmLiquidityAdded",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "position",
            "type": "pubkey"
          },
          {
            "name": "amountX",
            "type": "u64"
          },
          {
            "name": "amountY",
            "type": "u64"
          },
          {
            "name": "strategyId",
            "type": "u32"
          },
          {
            "name": "tokenXMint",
            "type": "pubkey"
          },
          {
            "name": "tokenYMint",
            "type": "pubkey"
          },
          {
            "name": "amountXSpent",
            "type": "u64"
          },
          {
            "name": "amountYSpent",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "meteoraDlmmLiquidityRemoved",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "position",
            "type": "pubkey"
          },
          {
            "name": "bpsToRemove",
            "type": "u16"
          },
          {
            "name": "strategyId",
            "type": "u32"
          },
          {
            "name": "tokenXMint",
            "type": "pubkey"
          },
          {
            "name": "tokenYMint",
            "type": "pubkey"
          },
          {
            "name": "amountXReceived",
            "type": "u64"
          },
          {
            "name": "amountYReceived",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "meteoraDlmmProDelegateSet",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "target",
            "docs": [
              "The position or limit order."
            ],
            "type": "pubkey"
          },
          {
            "name": "wallet",
            "docs": [
              "`None` when the delegate was revoked."
            ],
            "type": {
              "option": "pubkey"
            }
          },
          {
            "name": "permission",
            "type": "u32"
          }
        ]
      }
    },
    {
      "name": "meteoraDlmmProRewardClaimed",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "position",
            "type": "pubkey"
          },
          {
            "name": "strategyId",
            "type": "u32"
          },
          {
            "name": "rewardIndex",
            "type": "u8"
          },
          {
            "name": "rewardMint",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "docs": [
              "Reward received by the vault."
            ],
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "meteoraDlmmProSwapped",
      "docs": [
        "A swap the vault made directly on a DLMM Pro pool."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "pool",
            "type": "pubkey"
          },
          {
            "name": "sourceMint",
            "type": "pubkey"
          },
          {
            "name": "destinationMint",
            "type": "pubkey"
          },
          {
            "name": "sourceSpent",
            "type": "u64"
          },
          {
            "name": "destinationReceived",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "meteoraDlmmRemoveLiquidityParams",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bpsToRemove",
            "docs": [
              "Portion of liquidity to remove across the full position range."
            ],
            "type": "u16"
          },
          {
            "name": "remainingAccountsInfo",
            "type": {
              "defined": {
                "name": "remainingAccountsInfo"
              }
            }
          }
        ]
      }
    },
    {
      "name": "navUpdated",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "epoch",
            "type": "u64"
          },
          {
            "name": "totalAssets",
            "type": "u64"
          },
          {
            "name": "navPerShare",
            "type": "u64"
          },
          {
            "name": "highWaterMark",
            "type": "u64"
          },
          {
            "name": "managerFeeShares",
            "type": "u64"
          },
          {
            "name": "platformFeeShares",
            "type": "u64"
          },
          {
            "name": "overridden",
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "openLimitOrderParameters",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "isAskSide",
            "type": "bool"
          },
          {
            "name": "maxAmount",
            "type": "u64"
          },
          {
            "name": "relativeTick",
            "type": {
              "option": {
                "defined": {
                  "name": "relativeTick"
                }
              }
            }
          },
          {
            "name": "ticks",
            "type": {
              "vec": {
                "defined": {
                  "name": "tickLimitOrderAmount"
                }
              }
            }
          }
        ]
      }
    },
    {
      "name": "phoenixCancelId",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "nodePointer",
            "type": "u32"
          },
          {
            "name": "priceInTicks",
            "type": "u64"
          },
          {
            "name": "orderSequenceNumber",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "phoenixCancelMode",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "all"
          },
          {
            "name": "upTo",
            "fields": [
              {
                "name": "side",
                "type": {
                  "defined": {
                    "name": "phoenixSide"
                  }
                }
              },
              {
                "name": "numOrdersToCancel",
                "type": {
                  "option": "u64"
                }
              },
              {
                "name": "tickLimit",
                "type": {
                  "option": "u64"
                }
              }
            ]
          },
          {
            "name": "byId",
            "fields": [
              {
                "name": "orders",
                "type": {
                  "vec": {
                    "defined": {
                      "name": "phoenixCancelId"
                    }
                  }
                }
              }
            ]
          }
        ]
      }
    },
    {
      "name": "phoenixCanonicalUnwrapped",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "strategyId",
            "type": "u32"
          }
        ]
      }
    },
    {
      "name": "phoenixCollateralTransferred",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "fromStrategy",
            "type": "pubkey"
          },
          {
            "name": "toStrategy",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "phoenixConditionalOrderCancel",
      "docs": [
        "Triggers to disarm on the order at `conditional_order_index`."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "conditionalOrderIndex",
            "docs": [
              "Slot in the conditional orders account, 1 to 191."
            ],
            "type": "u8"
          },
          {
            "name": "greater",
            "type": "bool"
          },
          {
            "name": "less",
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "phoenixConditionalOrderCancelled",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "orderbook",
            "type": "pubkey"
          },
          {
            "name": "cancel",
            "type": {
              "defined": {
                "name": "phoenixConditionalOrderCancel"
              }
            }
          },
          {
            "name": "strategyId",
            "type": "u32"
          }
        ]
      }
    },
    {
      "name": "phoenixConditionalOrderPlaced",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "orderbook",
            "type": "pubkey"
          },
          {
            "name": "order",
            "type": {
              "defined": {
                "name": "phoenixPositionConditionalOrder"
              }
            }
          },
          {
            "name": "strategyId",
            "type": "u32"
          }
        ]
      }
    },
    {
      "name": "phoenixConditionalSize",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "baseLots",
            "fields": [
              "u64"
            ]
          },
          {
            "name": "percent",
            "fields": [
              "u8"
            ]
          }
        ]
      }
    },
    {
      "name": "phoenixFundsDeposited",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "traderAccount",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "strategyId",
            "type": "u32"
          }
        ]
      }
    },
    {
      "name": "phoenixFundsWithdrawn",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "traderAccount",
            "type": "pubkey"
          },
          {
            "name": "requested",
            "type": "u64"
          },
          {
            "name": "received",
            "docs": [
              "Canonical tokens paid out now and unwrapped into USDC, zero when the throttle queued it."
            ],
            "type": "u64"
          },
          {
            "name": "queued",
            "type": "bool"
          },
          {
            "name": "strategyId",
            "type": "u32"
          }
        ]
      }
    },
    {
      "name": "phoenixLimitOrderParams",
      "docs": [
        "Resting order, sized off-chain in Phoenix ticks and lots."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "side",
            "type": {
              "defined": {
                "name": "phoenixSide"
              }
            }
          },
          {
            "name": "priceInTicks",
            "type": "u64"
          },
          {
            "name": "numBaseLots",
            "type": "u64"
          },
          {
            "name": "postOnly",
            "docs": [
              "Never takes liquidity, `slide` reprices it behind the book instead of failing on a cross."
            ],
            "type": "bool"
          },
          {
            "name": "slide",
            "type": "bool"
          },
          {
            "name": "selfTradeBehavior",
            "docs": [
              "Ignored for post-only orders."
            ],
            "type": {
              "defined": {
                "name": "phoenixSelfTradeBehavior"
              }
            }
          },
          {
            "name": "matchLimit",
            "docs": [
              "Ignored for post-only orders."
            ],
            "type": {
              "option": "u64"
            }
          },
          {
            "name": "clientOrderId",
            "type": "u128"
          },
          {
            "name": "lastValidSlot",
            "type": {
              "option": "u64"
            }
          },
          {
            "name": "reduceOnly",
            "type": "bool"
          },
          {
            "name": "cancelExisting",
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "phoenixMarketOrderParams",
      "docs": [
        "Immediate-or-cancel order, sized off-chain in Phoenix ticks and lots."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "side",
            "type": {
              "defined": {
                "name": "phoenixSide"
              }
            }
          },
          {
            "name": "priceInTicks",
            "docs": [
              "Worst acceptable price, `None` takes any price."
            ],
            "type": {
              "option": "u64"
            }
          },
          {
            "name": "numBaseLots",
            "type": "u64"
          },
          {
            "name": "numQuoteLots",
            "type": {
              "option": "u64"
            }
          },
          {
            "name": "minBaseLotsToFill",
            "type": "u64"
          },
          {
            "name": "minQuoteLotsToFill",
            "type": "u64"
          },
          {
            "name": "selfTradeBehavior",
            "type": {
              "defined": {
                "name": "phoenixSelfTradeBehavior"
              }
            }
          },
          {
            "name": "matchLimit",
            "type": {
              "option": "u64"
            }
          },
          {
            "name": "clientOrderId",
            "type": "u128"
          },
          {
            "name": "lastValidSlot",
            "type": {
              "option": "u64"
            }
          },
          {
            "name": "reduceOnly",
            "docs": [
              "Closing a position is an exit path, so reduce-only orders stay open in reduce-only status."
            ],
            "type": "bool"
          },
          {
            "name": "cancelExisting",
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "phoenixOrderKind",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "market"
          },
          {
            "name": "limit"
          },
          {
            "name": "postOnly"
          }
        ]
      }
    },
    {
      "name": "phoenixOrderPlaced",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "orderbook",
            "type": "pubkey"
          },
          {
            "name": "side",
            "type": {
              "defined": {
                "name": "phoenixSide"
              }
            }
          },
          {
            "name": "kind",
            "type": {
              "defined": {
                "name": "phoenixOrderKind"
              }
            }
          },
          {
            "name": "priceInTicks",
            "type": {
              "option": "u64"
            }
          },
          {
            "name": "numBaseLots",
            "type": "u64"
          },
          {
            "name": "reduceOnly",
            "type": "bool"
          },
          {
            "name": "baseLotsFilled",
            "type": "u64"
          },
          {
            "name": "quoteLotsFilled",
            "type": "u64"
          },
          {
            "name": "baseLotsPosted",
            "type": "u64"
          },
          {
            "name": "orderSequenceNumber",
            "docs": [
              "Set when part of the order rested on the book, the id cancels it by id."
            ],
            "type": {
              "option": "u64"
            }
          },
          {
            "name": "strategyId",
            "type": "u32"
          }
        ]
      }
    },
    {
      "name": "phoenixOrdersCancelled",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "orderbook",
            "type": "pubkey"
          },
          {
            "name": "mode",
            "type": {
              "defined": {
                "name": "phoenixCancelMode"
              }
            }
          },
          {
            "name": "strategyId",
            "type": "u32"
          }
        ]
      }
    },
    {
      "name": "phoenixPositionConditionalOrder",
      "docs": [
        "Take-profit and stop-loss of an open position, priced off-chain in Phoenix ticks."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "assetId",
            "type": "u32"
          },
          {
            "name": "greater",
            "docs": [
              "Fires when the price rises through its trigger."
            ],
            "type": {
              "option": {
                "defined": {
                  "name": "phoenixTriggerOrder"
                }
              }
            }
          },
          {
            "name": "less",
            "docs": [
              "Fires when the price falls through its trigger."
            ],
            "type": {
              "option": {
                "defined": {
                  "name": "phoenixTriggerOrder"
                }
              }
            }
          },
          {
            "name": "size",
            "type": {
              "defined": {
                "name": "phoenixConditionalSize"
              }
            }
          }
        ]
      }
    },
    {
      "name": "phoenixSelfTradeBehavior",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "abort"
          },
          {
            "name": "cancelProvide"
          },
          {
            "name": "decrementTake"
          }
        ]
      }
    },
    {
      "name": "phoenixSide",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "bid"
          },
          {
            "name": "ask"
          }
        ]
      }
    },
    {
      "name": "phoenixTriggerKind",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "ioc"
          },
          {
            "name": "limit"
          }
        ]
      }
    },
    {
      "name": "phoenixTriggerOrder",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "tradeSide",
            "type": {
              "defined": {
                "name": "phoenixSide"
              }
            }
          },
          {
            "name": "kind",
            "type": {
              "defined": {
                "name": "phoenixTriggerKind"
              }
            }
          },
          {
            "name": "triggerPriceInTicks",
            "type": "u64"
          },
          {
            "name": "executionPriceInTicks",
            "docs": [
              "Worst price of the order sent when the trigger fires."
            ],
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "placeLimitOrderParams",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "isAskSide",
            "type": "bool"
          },
          {
            "name": "padding",
            "type": {
              "array": [
                "u8",
                16
              ]
            }
          },
          {
            "name": "relativeBin",
            "type": {
              "option": {
                "defined": {
                  "name": "relativeBin"
                }
              }
            }
          },
          {
            "name": "bins",
            "type": {
              "vec": {
                "defined": {
                  "name": "binLimitOrderAmount"
                }
              }
            }
          }
        ]
      }
    },
    {
      "name": "platformFeeClaimed",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "shares",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "pool",
      "serialization": "bytemuck",
      "repr": {
        "kind": "c"
      },
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "tokenXMint",
            "type": "pubkey"
          },
          {
            "name": "tokenYMint",
            "type": "pubkey"
          },
          {
            "name": "reserveX",
            "type": "pubkey"
          },
          {
            "name": "reserveY",
            "type": "pubkey"
          },
          {
            "name": "creator",
            "type": "pubkey"
          },
          {
            "name": "feeConfig",
            "type": {
              "defined": {
                "name": "feeConfig"
              }
            }
          },
          {
            "name": "variableFee",
            "type": {
              "defined": {
                "name": "variableFee"
              }
            }
          },
          {
            "name": "poolPartner",
            "type": {
              "defined": {
                "name": "poolPartner"
              }
            }
          },
          {
            "name": "liquidity",
            "type": "u128"
          },
          {
            "name": "initSqrtPrice",
            "type": "u128"
          },
          {
            "name": "sqrtPrice",
            "type": "u128"
          },
          {
            "name": "feeGrowthGlobalX",
            "type": "u128"
          },
          {
            "name": "feeGrowthGlobalY",
            "type": "u128"
          },
          {
            "name": "tickArrayBitmap",
            "type": {
              "array": [
                "u64",
                16
              ]
            }
          },
          {
            "name": "activationPoint",
            "type": "u64"
          },
          {
            "name": "protocolFeeX",
            "type": "u64"
          },
          {
            "name": "protocolFeeY",
            "type": "u64"
          },
          {
            "name": "tickCurrentId",
            "type": "i32"
          },
          {
            "name": "tickSpacing",
            "type": "u16"
          },
          {
            "name": "poolStatus",
            "type": "u16"
          },
          {
            "name": "partnerFeeBps",
            "type": "u16"
          },
          {
            "name": "poolType",
            "type": "u8"
          },
          {
            "name": "tokenXFlag",
            "type": "u8"
          },
          {
            "name": "tokenYFlag",
            "type": "u8"
          },
          {
            "name": "activationType",
            "type": "u8"
          },
          {
            "name": "collectFeeMode",
            "type": "u8"
          },
          {
            "name": "extensions",
            "type": "u8"
          },
          {
            "name": "isBitmapExtensionInitialized",
            "type": "u8"
          },
          {
            "name": "padding0",
            "type": {
              "array": [
                "u8",
                7
              ]
            }
          },
          {
            "name": "padding1",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          },
          {
            "name": "padding2",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          }
        ]
      }
    },
    {
      "name": "poolPartner",
      "serialization": "bytemuck",
      "repr": {
        "kind": "c"
      },
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "partner",
            "type": "pubkey"
          },
          {
            "name": "pendingFeeX",
            "type": "u64"
          },
          {
            "name": "pendingFeeY",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "positionV2",
      "serialization": "bytemuck",
      "repr": {
        "kind": "c"
      },
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "lbPair",
            "type": "pubkey"
          },
          {
            "name": "owner",
            "type": "pubkey"
          },
          {
            "name": "liquidityShares",
            "type": {
              "array": [
                "u128",
                70
              ]
            }
          },
          {
            "name": "rewardInfos",
            "type": {
              "array": [
                {
                  "defined": {
                    "name": "userRewardInfo"
                  }
                },
                70
              ]
            }
          },
          {
            "name": "feeInfos",
            "type": {
              "array": [
                {
                  "defined": {
                    "name": "feeInfo"
                  }
                },
                70
              ]
            }
          },
          {
            "name": "lowerBinId",
            "type": "i32"
          },
          {
            "name": "upperBinId",
            "type": "i32"
          },
          {
            "name": "lastUpdatedAt",
            "type": "i64"
          },
          {
            "name": "totalClaimedFeeXAmount",
            "type": "u64"
          },
          {
            "name": "totalClaimedFeeYAmount",
            "type": "u64"
          },
          {
            "name": "totalClaimedRewards",
            "type": {
              "array": [
                "u64",
                2
              ]
            }
          },
          {
            "name": "operator",
            "type": "pubkey"
          },
          {
            "name": "lockReleasePoint",
            "type": "u64"
          },
          {
            "name": "padding0",
            "type": "u8"
          },
          {
            "name": "feeOwner",
            "type": "pubkey"
          },
          {
            "name": "version",
            "type": "u8"
          },
          {
            "name": "permissionlessOperationBits",
            "type": "u8"
          },
          {
            "name": "reserved",
            "type": {
              "array": [
                "u8",
                85
              ]
            }
          }
        ]
      }
    },
    {
      "name": "protocolFee",
      "serialization": "bytemuck",
      "repr": {
        "kind": "c"
      },
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "amountX",
            "type": "u64"
          },
          {
            "name": "amountY",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "protocolPaused",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "guardian",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "protocolStatus",
      "repr": {
        "kind": "rust"
      },
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "normal"
          },
          {
            "name": "paused"
          },
          {
            "name": "reduceOnly"
          }
        ]
      }
    },
    {
      "name": "relativeBin",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "activeId",
            "type": "i32"
          },
          {
            "name": "maxActiveBinSlippage",
            "type": "i32"
          }
        ]
      }
    },
    {
      "name": "relativeTick",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "spacingAlignedMinTickId",
            "type": "i32"
          },
          {
            "name": "spacingAlignedMaxTickId",
            "type": "i32"
          }
        ]
      }
    },
    {
      "name": "remainingAccountsInfo",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "slices",
            "type": {
              "vec": {
                "defined": {
                  "name": "remainingAccountsSlice"
                }
              }
            }
          }
        ]
      }
    },
    {
      "name": "remainingAccountsSlice",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "accountsType",
            "type": {
              "defined": {
                "name": "accountsType"
              }
            }
          },
          {
            "name": "length",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "removeLiquidityByBpsParameters",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "minAmountX",
            "type": "u64"
          },
          {
            "name": "minAmountY",
            "type": "u64"
          },
          {
            "name": "expectedLayoutVersion",
            "type": {
              "option": "u16"
            }
          },
          {
            "name": "bps",
            "type": "u16"
          },
          {
            "name": "bitmap",
            "type": {
              "option": "u64"
            }
          }
        ]
      }
    },
    {
      "name": "removePositionParameters",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "expectedLayoutVersion",
            "type": {
              "option": "u16"
            }
          },
          {
            "name": "bitmap",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "rewardInfo",
      "docs": [
        "Stores the state relevant for tracking liquidity mining rewards"
      ],
      "serialization": "bytemuck",
      "repr": {
        "kind": "c"
      },
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "mint",
            "type": "pubkey"
          },
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "funder",
            "type": "pubkey"
          },
          {
            "name": "rewardDuration",
            "type": "u64"
          },
          {
            "name": "rewardDurationEnd",
            "type": "u64"
          },
          {
            "name": "rewardRate",
            "type": "u128"
          },
          {
            "name": "lastUpdateTime",
            "type": "u64"
          },
          {
            "name": "cumulativeSecondsWithEmptyLiquidityReward",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "shareMetadataCreated",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "shareMint",
            "type": "pubkey"
          },
          {
            "name": "name",
            "type": "string"
          },
          {
            "name": "symbol",
            "type": "string"
          },
          {
            "name": "uri",
            "type": "string"
          }
        ]
      }
    },
    {
      "name": "shareMetadataUpdated",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "shareMint",
            "type": "pubkey"
          },
          {
            "name": "name",
            "type": "string"
          },
          {
            "name": "symbol",
            "type": "string"
          },
          {
            "name": "uri",
            "type": "string"
          }
        ]
      }
    },
    {
      "name": "shareSupplyMigrated",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "shareSupply",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "sqrtPriceSlippage",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "minSqrtPrice",
            "type": "u128"
          },
          {
            "name": "maxSqrtPrice",
            "type": "u128"
          }
        ]
      }
    },
    {
      "name": "staticParameters",
      "docs": [
        "Parameter that set by the protocol"
      ],
      "serialization": "bytemuck",
      "repr": {
        "kind": "c"
      },
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "baseFactor",
            "type": "u16"
          },
          {
            "name": "filterPeriod",
            "type": "u16"
          },
          {
            "name": "decayPeriod",
            "type": "u16"
          },
          {
            "name": "reductionFactor",
            "type": "u16"
          },
          {
            "name": "variableFeeControl",
            "type": "u32"
          },
          {
            "name": "maxVolatilityAccumulator",
            "type": "u32"
          },
          {
            "name": "minBinId",
            "type": "i32"
          },
          {
            "name": "maxBinId",
            "type": "i32"
          },
          {
            "name": "protocolShare",
            "type": "u16"
          },
          {
            "name": "baseFeePowerFactor",
            "type": "u8"
          },
          {
            "name": "functionType",
            "type": "u8"
          },
          {
            "name": "collectFeeMode",
            "type": "u8"
          },
          {
            "name": "padding",
            "type": {
              "array": [
                "u8",
                3
              ]
            }
          }
        ]
      }
    },
    {
      "name": "strategy",
      "docs": [
        "Record of where a vault's funds are utilized. Holds no accounting, NAV is tracked off-chain."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "docs": [
              "The vault this strategy belongs to."
            ],
            "type": "pubkey"
          },
          {
            "name": "createdTs",
            "docs": [
              "Timestamp the strategy was created."
            ],
            "type": "i64"
          },
          {
            "name": "lastActionTs",
            "docs": [
              "Timestamp of the last execute/exit on the strategy."
            ],
            "type": "i64"
          },
          {
            "name": "id",
            "docs": [
              "ID unique to the strategy within the vault."
            ],
            "type": "u32"
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "version",
            "docs": [
              "Layout version, see [STRATEGY_VERSION]."
            ],
            "type": "u8"
          },
          {
            "name": "padding0",
            "type": {
              "array": [
                "u8",
                2
              ]
            }
          },
          {
            "name": "reserved",
            "docs": [
              "Reserved for future fields, the enum has to stay last."
            ],
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          },
          {
            "name": "strategyType",
            "docs": [
              "Details about the underlying protocol and action of the strategy."
            ],
            "type": {
              "defined": {
                "name": "hedge_vault::state::strategy::StrategyType"
              }
            }
          }
        ]
      }
    },
    {
      "name": "strategyClosed",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "id",
            "type": "u32"
          },
          {
            "name": "strategyType",
            "type": {
              "defined": {
                "name": "hedge_vault::state::strategy::StrategyType"
              }
            }
          },
          {
            "name": "createdTs",
            "type": "i64"
          },
          {
            "name": "closedTs",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "strategyInitialized",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "strategy",
            "type": "pubkey"
          },
          {
            "name": "id",
            "type": "u32"
          },
          {
            "name": "strategyType",
            "type": {
              "defined": {
                "name": "hedge_vault::state::strategy::StrategyType"
              }
            }
          },
          {
            "name": "createdTs",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "strategyParameters",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "minBinId",
            "type": "i32"
          },
          {
            "name": "maxBinId",
            "type": "i32"
          },
          {
            "name": "strategyType",
            "type": {
              "defined": {
                "name": "hedge_vault::dlmm::types::StrategyType"
              }
            }
          },
          {
            "name": "parameteres",
            "type": {
              "array": [
                "u8",
                64
              ]
            }
          }
        ]
      }
    },
    {
      "name": "swapAuthoritySwept",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "mint",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "sweeper",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "swapPartialFillParameters",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "inputAmount",
            "type": "u64"
          },
          {
            "name": "minimumOutputAmount",
            "type": "u64"
          },
          {
            "name": "tickIdLimit",
            "type": {
              "option": "i32"
            }
          },
          {
            "name": "feeLimit",
            "type": {
              "defined": {
                "name": "feeLimit"
              }
            }
          }
        ]
      }
    },
    {
      "name": "tickLimitOrderAmount",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "id",
            "type": "i32"
          },
          {
            "name": "amount",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "tickRange",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "tickLowerId",
            "type": "i32"
          },
          {
            "name": "tickUpperId",
            "type": "i32"
          }
        ]
      }
    },
    {
      "name": "userRewardInfo",
      "serialization": "bytemuck",
      "repr": {
        "kind": "c"
      },
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "rewardPerTokenCompletes",
            "type": {
              "array": [
                "u128",
                2
              ]
            }
          },
          {
            "name": "rewardPendings",
            "type": {
              "array": [
                "u64",
                2
              ]
            }
          }
        ]
      }
    },
    {
      "name": "variableFee",
      "serialization": "bytemuck",
      "repr": {
        "kind": "c"
      },
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "sqrtPriceReference",
            "type": "u128"
          },
          {
            "name": "lastSignificantSwapTimestamp",
            "type": "u64"
          },
          {
            "name": "lastReferenceTimestamp",
            "type": "u64"
          },
          {
            "name": "volatilityAccumulator",
            "type": "u32"
          },
          {
            "name": "volatilityReference",
            "type": "u32"
          },
          {
            "name": "padding0",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "variableParameters",
      "docs": [
        "Parameters that changes based on dynamic of the market"
      ],
      "serialization": "bytemuck",
      "repr": {
        "kind": "c"
      },
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "volatilityAccumulator",
            "type": "u32"
          },
          {
            "name": "volatilityReference",
            "type": "u32"
          },
          {
            "name": "indexReference",
            "type": "i32"
          },
          {
            "name": "padding",
            "type": {
              "array": [
                "u8",
                4
              ]
            }
          },
          {
            "name": "lastUpdateTimestamp",
            "type": "i64"
          },
          {
            "name": "padding1",
            "type": {
              "array": [
                "u8",
                8
              ]
            }
          }
        ]
      }
    },
    {
      "name": "vault",
      "serialization": "bytemuck",
      "repr": {
        "kind": "c"
      },
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "id",
            "docs": [
              "Unique vault ID."
            ],
            "type": "u64"
          },
          {
            "name": "authority",
            "docs": [
              "Authority allowed to manage the vault."
            ],
            "type": "pubkey"
          },
          {
            "name": "name",
            "docs": [
              "Name of the vault (utf8 bytes, padded with 0s)."
            ],
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          },
          {
            "name": "reservedKeys",
            "docs": [
              "80..112, reserved for `pending_authority`. Vault metadata beyond `name` lives off-chain."
            ],
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          },
          {
            "name": "parent",
            "docs": [
              "Vault this escrow belongs to, zero on a vault that takes deposits. Set by `escrow_create`."
            ],
            "type": "pubkey"
          },
          {
            "name": "depositMint",
            "docs": [
              "Mint accepted as vault deposits."
            ],
            "type": "pubkey"
          },
          {
            "name": "shareMint",
            "docs": [
              "Mint of the tokenized vault shares, authority is the vault."
            ],
            "type": "pubkey"
          },
          {
            "name": "depositCap",
            "docs": [
              "Max total assets accepted including pending deposits, denoted in deposit mint."
            ],
            "type": "u64"
          },
          {
            "name": "totalAssets",
            "docs": [
              "Last reported total value of vault holdings, adjusted on request resolution. Denoted in deposit mint."
            ],
            "type": "u64"
          },
          {
            "name": "navPerShare",
            "docs": [
              "Last recorded value of one share, scaled by [NAV_PRECISION]. Denoted in deposit mint."
            ],
            "type": "u64"
          },
          {
            "name": "highWaterMark",
            "docs": [
              "All-time highest recorded NAV per share after fees.",
              "",
              "Performance fees are only taken on profits above this mark."
            ],
            "type": "u64"
          },
          {
            "name": "navEpoch",
            "docs": [
              "Epoch of the last NAV update."
            ],
            "type": "u64"
          },
          {
            "name": "lastNavTs",
            "docs": [
              "Timestamp of the last NAV update, used to prorate management fees."
            ],
            "type": "i64"
          },
          {
            "name": "pendingDeposits",
            "docs": [
              "Total deposit mint held in deposit escrow awaiting resolution."
            ],
            "type": "u64"
          },
          {
            "name": "pendingWithdrawalShares",
            "docs": [
              "Total shares held in share escrow awaiting resolution."
            ],
            "type": "u64"
          },
          {
            "name": "unclaimedManagerFeeShares",
            "docs": [
              "Fee shares accrued to the vault manager, minted on claim."
            ],
            "type": "u64"
          },
          {
            "name": "unclaimedPlatformFeeShares",
            "docs": [
              "Fee shares accrued to the platform, minted on claim."
            ],
            "type": "u64"
          },
          {
            "name": "epochOutflow",
            "docs": [
              "Deposit mint paid out to withdrawals since the last NAV update."
            ],
            "type": "u64"
          },
          {
            "name": "nextStrategyId",
            "docs": [
              "Next strategy ID, increments with each new strategy."
            ],
            "type": "u32"
          },
          {
            "name": "performanceFeeBps",
            "docs": [
              "Fee taken from profits above the high water mark that goes to the vault manager, denoted in basis points."
            ],
            "type": "u16"
          },
          {
            "name": "managementFeeBps",
            "docs": [
              "Annualized fee taken on total assets that goes to the vault manager, denoted in basis points."
            ],
            "type": "u16"
          },
          {
            "name": "status",
            "docs": [
              "Determines operational status of the vault."
            ],
            "type": {
              "defined": {
                "name": "vaultStatus"
              }
            }
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "version",
            "docs": [
              "Layout version, see [VAULT_VERSION]."
            ],
            "type": "u8"
          },
          {
            "name": "depositPaused",
            "docs": [
              "Nonzero when the manager has paused deposit requests and their resolution."
            ],
            "type": "u8"
          },
          {
            "name": "withdrawalPaused",
            "docs": [
              "Nonzero when the manager has paused withdrawal requests and their resolution."
            ],
            "type": "u8"
          },
          {
            "name": "approvalRequired",
            "docs": [
              "Nonzero makes every request wait for the vault authority's approval before it can resolve.",
              "Set by the manager via `vault_update`."
            ],
            "type": "u8"
          },
          {
            "name": "forgivenessBps",
            "docs": [
              "Yearly rate at which [Vault::loss_carry] decays, in basis points. Zero keeps the carry",
              "until it is earned back. Set by the config admin via `vault_forgiveness_update`."
            ],
            "type": "u16"
          },
          {
            "name": "childCount",
            "docs": [
              "Escrows open under this vault, must be zero before the vault can be closed."
            ],
            "type": "u8"
          },
          {
            "name": "selection",
            "docs": [
              "Nonzero while the vault's manager is a candidate in selection: only the vault authority may",
              "request deposits. Copied from [crate::Manager::stage] at creation, cleared by `manager_promote`."
            ],
            "type": "u8"
          },
          {
            "name": "reserved0",
            "docs": [
              "314..320, reserved."
            ],
            "type": {
              "array": [
                "u8",
                6
              ]
            }
          },
          {
            "name": "minDeposit",
            "docs": [
              "Smallest deposit accepted per request, denoted in deposit mint. Zero disables the check."
            ],
            "type": "u64"
          },
          {
            "name": "minWithdrawalShares",
            "docs": [
              "Smallest shares accepted per withdrawal request unless it is the withdrawer's full balance. Zero disables the check."
            ],
            "type": "u64"
          },
          {
            "name": "shareSupply",
            "docs": [
              "Shares issued and not redeemed through this program, excluding unclaimed fee shares. Prices NAV in",
              "place of the mint supply, which any holder can lower with a direct burn."
            ],
            "type": "u64"
          },
          {
            "name": "reserved1",
            "docs": [
              "344..360, reserved for `total_deposited`, `total_withdrawn`."
            ],
            "type": {
              "array": [
                "u8",
                16
              ]
            }
          },
          {
            "name": "feeEffectiveTs",
            "docs": [
              "Timestamp from which the pending fees apply, zero when no fee change is pending."
            ],
            "type": "i64"
          },
          {
            "name": "reserved2",
            "docs": [
              "368..380, reserved for `epoch_inflow` and per-vault deviation/outflow bps."
            ],
            "type": {
              "array": [
                "u8",
                12
              ]
            }
          },
          {
            "name": "pendingPerformanceFeeBps",
            "docs": [
              "Performance fee that replaces [Vault::performance_fee_bps] once [Vault::fee_effective_ts] has passed."
            ],
            "type": "u16"
          },
          {
            "name": "pendingManagementFeeBps",
            "docs": [
              "Management fee that replaces [Vault::management_fee_bps] once [Vault::fee_effective_ts] has passed."
            ],
            "type": "u16"
          },
          {
            "name": "openStrategyCount",
            "docs": [
              "Strategies currently open on the vault, must be zero before the vault can be closed."
            ],
            "type": "u32"
          },
          {
            "name": "delegateCount",
            "docs": [
              "Delegates currently set on the vault, must be zero before the vault can be closed."
            ],
            "type": "u32"
          },
          {
            "name": "lossCarry",
            "docs": [
              "Unrecovered loss in deposit mint. Gains repay it before any performance fee is charged.",
              "Grows on losses and on management fees, shrinks pro rata on withdrawal resolve and by",
              "[Vault::forgiveness_bps] over time, untouched by deposits."
            ],
            "type": "u64"
          },
          {
            "name": "reserved3",
            "docs": [
              "400..424, reserved for `nav_update_count` and future fields."
            ],
            "type": {
              "array": [
                "u8",
                24
              ]
            }
          }
        ]
      }
    },
    {
      "name": "vaultClosed",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "vaultDelegateArgs",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "permissions",
            "docs": [
              "Bitmask of `DELEGATE_*` permission groups."
            ],
            "type": "u64"
          },
          {
            "name": "expiresAt",
            "docs": [
              "Unix timestamp from which the delegate stops working, zero means it never expires."
            ],
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "vaultForgivenessUpdated",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "forgivenessBps",
            "type": "u16"
          }
        ]
      }
    },
    {
      "name": "vaultInitializeArgs",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "name",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          },
          {
            "name": "performanceFeeBps",
            "type": "u16"
          },
          {
            "name": "managementFeeBps",
            "type": "u16"
          },
          {
            "name": "depositCap",
            "type": "u64"
          },
          {
            "name": "minDeposit",
            "type": "u64"
          },
          {
            "name": "minWithdrawalShares",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "vaultInitialized",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "id",
            "type": "u64"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "depositMint",
            "type": "pubkey"
          },
          {
            "name": "shareMint",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "vaultShareMetadataArgs",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "name",
            "docs": [
              "Metaplex caps these at 32, 10 and 200 bytes."
            ],
            "type": "string"
          },
          {
            "name": "symbol",
            "type": "string"
          },
          {
            "name": "uri",
            "type": "string"
          }
        ]
      }
    },
    {
      "name": "vaultStatus",
      "repr": {
        "kind": "rust"
      },
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "normal"
          },
          {
            "name": "paused"
          },
          {
            "name": "reduceOnly"
          },
          {
            "name": "frozen"
          }
        ]
      }
    },
    {
      "name": "vaultUpdateArgs",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "performanceFeeBps",
            "type": {
              "option": "u16"
            }
          },
          {
            "name": "managementFeeBps",
            "type": {
              "option": "u16"
            }
          },
          {
            "name": "depositCap",
            "type": {
              "option": "u64"
            }
          },
          {
            "name": "minDeposit",
            "type": {
              "option": "u64"
            }
          },
          {
            "name": "minWithdrawalShares",
            "type": {
              "option": "u64"
            }
          },
          {
            "name": "depositPaused",
            "type": {
              "option": "bool"
            }
          },
          {
            "name": "withdrawalPaused",
            "type": {
              "option": "bool"
            }
          },
          {
            "name": "approvalRequired",
            "type": {
              "option": "bool"
            }
          }
        ]
      }
    },
    {
      "name": "vaultUpdated",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "performanceFeeBps",
            "type": "u16"
          },
          {
            "name": "managementFeeBps",
            "type": "u16"
          },
          {
            "name": "pendingPerformanceFeeBps",
            "type": "u16"
          },
          {
            "name": "pendingManagementFeeBps",
            "type": "u16"
          },
          {
            "name": "feeEffectiveTs",
            "type": "i64"
          },
          {
            "name": "depositCap",
            "type": "u64"
          },
          {
            "name": "minDeposit",
            "type": "u64"
          },
          {
            "name": "minWithdrawalShares",
            "type": "u64"
          },
          {
            "name": "status",
            "type": {
              "defined": {
                "name": "vaultStatus"
              }
            }
          },
          {
            "name": "depositPaused",
            "type": "bool"
          },
          {
            "name": "withdrawalPaused",
            "type": "bool"
          },
          {
            "name": "approvalRequired",
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "vaultWentLive",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "withdrawalApproved",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "shares",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "withdrawalCancelled",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "shares",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "withdrawalRejected",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "shares",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "withdrawalRequest",
      "docs": [
        "Pending withdrawal, resolvable once the vault NAV is updated in a later epoch."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "docs": [
              "Authority of the request, receives the redeemed deposit mint."
            ],
            "type": "pubkey"
          },
          {
            "name": "vault",
            "docs": [
              "The vault this request is for."
            ],
            "type": "pubkey"
          },
          {
            "name": "shares",
            "docs": [
              "Shares held in the vault's share escrow."
            ],
            "type": "u64"
          },
          {
            "name": "epoch",
            "docs": [
              "Epoch the request was made in."
            ],
            "type": "u64"
          },
          {
            "name": "createdTs",
            "docs": [
              "Timestamp the request was created."
            ],
            "type": "i64"
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "rentEscrow",
            "docs": [
              "Lamports held above this account's own rent, earmarked for the payout token account created",
              "at settlement. Refunded with the rent when the request closes."
            ],
            "type": "u64"
          },
          {
            "name": "approved",
            "docs": [
              "Nonzero once the vault authority approved this request at its current amount."
            ],
            "type": "u8"
          },
          {
            "name": "reserved",
            "docs": [
              "Reserved for future fields."
            ],
            "type": {
              "array": [
                "u8",
                23
              ]
            }
          }
        ]
      }
    },
    {
      "name": "withdrawalRequested",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "shares",
            "type": "u64"
          },
          {
            "name": "pendingShares",
            "type": "u64"
          },
          {
            "name": "epoch",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "withdrawalResolved",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "shares",
            "type": "u64"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "navPerShare",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "hedge_vault::dlmm::types::StrategyType",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "spotOneSide"
          },
          {
            "name": "curveOneSide"
          },
          {
            "name": "bidAskOneSide"
          },
          {
            "name": "spotBalanced"
          },
          {
            "name": "curveBalanced"
          },
          {
            "name": "bidAskBalanced"
          },
          {
            "name": "spotImBalanced"
          },
          {
            "name": "curveImBalanced"
          },
          {
            "name": "bidAskImBalanced"
          }
        ]
      }
    },
    {
      "name": "hedge_vault::state::strategy::StrategyType",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "jupiterSwap",
            "fields": [
              {
                "name": "targetMint",
                "type": "pubkey"
              }
            ]
          },
          {
            "name": "meteoraDlmm",
            "fields": [
              {
                "name": "position",
                "type": "pubkey"
              }
            ]
          },
          {
            "name": "phoenixPerp",
            "fields": [
              {
                "name": "traderAccount",
                "type": "pubkey"
              }
            ]
          },
          {
            "name": "meteoraDlmmLimitOrder",
            "fields": [
              {
                "name": "limitOrder",
                "type": "pubkey"
              }
            ]
          },
          {
            "name": "meteoraDlmmPro",
            "fields": [
              {
                "name": "position",
                "type": "pubkey"
              }
            ]
          },
          {
            "name": "meteoraDlmmProLimitOrder",
            "fields": [
              {
                "name": "limitOrder",
                "type": "pubkey"
              }
            ]
          },
          {
            "name": "kaminoLend",
            "fields": [
              {
                "name": "obligation",
                "type": "pubkey"
              }
            ]
          },
          {
            "name": "phoenixIsolated",
            "fields": [
              {
                "name": "traderAccount",
                "type": "pubkey"
              }
            ]
          }
        ]
      }
    }
  ],
  "constants": [
    {
      "name": "configVersion",
      "docs": [
        "Layout versions, bumped whenever an account grows. Zero means the pre-versioned layout."
      ],
      "type": "u8",
      "value": "2"
    },
    {
      "name": "defaultMaxSlippageBps",
      "docs": [
        "Max embedded Jupiter slippage accepted when [Config::max_slippage_bps] is unset (legacy zero)."
      ],
      "type": "u16",
      "value": "1000"
    },
    {
      "name": "delegateAll",
      "docs": [
        "Every group above, a delegate's permissions must be a non-empty subset of it."
      ],
      "type": "u64",
      "value": "23"
    },
    {
      "name": "delegateJupiter",
      "docs": [
        "Delegate permission groups, one bit per protocol, see [crate::Delegate]."
      ],
      "type": "u64",
      "value": "1"
    },
    {
      "name": "delegateKamino",
      "docs": [
        "Sits above [DELEGATE_RESCUE], which took the bit after Phoenix."
      ],
      "type": "u64",
      "value": "16"
    },
    {
      "name": "delegateMeteoraDlmm",
      "type": "u64",
      "value": "2"
    },
    {
      "name": "delegatePhoenix",
      "type": "u64",
      "value": "4"
    },
    {
      "name": "delegateRescue",
      "docs": [
        "Marks a rescue delegate: set only by the config admin, acts only while the vault is frozen."
      ],
      "type": "u64",
      "value": "8"
    },
    {
      "name": "epochDuration",
      "docs": [
        "Duration of a NAV epoch in seconds. NAV is updated at most once per epoch."
      ],
      "type": "i64",
      "value": "14400"
    },
    {
      "name": "feeIncreaseDelay",
      "docs": [
        "Delay before a manager fee increase takes effect, so depositors can exit first."
      ],
      "type": "i64",
      "value": "172800"
    },
    {
      "name": "maxBps",
      "type": "u16",
      "value": "10000"
    },
    {
      "name": "maxChildVaults",
      "docs": [
        "Max escrows open under one vault, keeps every idle ATA inside the keeper's first snapshot chunk."
      ],
      "type": "u8",
      "value": "16"
    },
    {
      "name": "maxForgivenessBps",
      "docs": [
        "Max yearly decay of a vault's loss carry. At the cap a one-month-old loss is 8% forgiven."
      ],
      "type": "u16",
      "value": "10000"
    },
    {
      "name": "maxManagementFeeBps",
      "docs": [
        "Max annualized manager fee on total assets."
      ],
      "type": "u16",
      "value": "500"
    },
    {
      "name": "maxPerformanceFeeBps",
      "docs": [
        "Max manager fee on profits above the high water mark."
      ],
      "type": "u16",
      "value": "5000"
    },
    {
      "name": "maxPlatformManagementFeeBps",
      "docs": [
        "Max annualized platform management fee, charged to depositors on top of the manager fees."
      ],
      "type": "u16",
      "value": "200"
    },
    {
      "name": "maxPlatformPerformanceFeeBps",
      "docs": [
        "Max share of the manager performance fee that goes to the platform."
      ],
      "type": "u16",
      "value": "5000"
    },
    {
      "name": "navPrecision",
      "docs": [
        "Precision of NAV per share, 1e9 = 1 deposit mint unit per share."
      ],
      "type": "u64",
      "value": "1000000000"
    },
    {
      "name": "secondsPerYear",
      "docs": [
        "Used to prorate annualized management fees."
      ],
      "type": "i64",
      "value": "31536000"
    },
    {
      "name": "strategyVersion",
      "type": "u8",
      "value": "1"
    },
    {
      "name": "swapAuthoritySolBuffer",
      "docs": [
        "SOL the manager lends a vault's swap authority for one swap, refunded when it ends."
      ],
      "type": "u64",
      "value": "10000000"
    },
    {
      "name": "vaultVersion",
      "type": "u8",
      "value": "2"
    }
  ]
};
