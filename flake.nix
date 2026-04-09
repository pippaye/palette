# see flake schema: https://nixos.wiki/wiki/flakes
{
  description = "description";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs =
    {
      self,
      nixpkgs,
      flake-utils,
    }@inputs:
    flake-utils.lib.eachDefaultSystem (
      system:
      let
        pkgs = nixpkgs.legacyPackages."${system}";
      in
      {
        formatter = pkgs.nixfmt;
        # pkgs.mkShell manual: https://nixos.org/manual/nixpkgs/stable/#sec-pkgs-mkShell
        devShell = pkgs.mkShell {
          buildInputs = [
            pkgs.bun
            pkgs.python313
            pkgs.uv
          ];
          shellHook = ''

          '';
        };
      }
    );
}
