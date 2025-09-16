lint: ; pnpm -r lint
typecheck: ; pnpm -r typecheck
test-api: ; pnpm -C apps/api test
test-web: ; pnpm -C apps/web test
