import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function getBuildVersion(): string {
  if (process.env.VERCEL_DEPLOYMENT_ID) return process.env.VERCEL_DEPLOYMENT_ID;
  if (process.env.VERCEL_GIT_COMMIT_SHA) return process.env.VERCEL_GIT_COMMIT_SHA;

  try {
    const buildIdPath = path.join(process.cwd(), '.next', 'BUILD_ID');
    if (fs.existsSync(buildIdPath)) {
      const id = fs.readFileSync(buildIdPath, 'utf8').trim();
      if (id) return id;
    }
  } catch {}

  return 'locagestion-dev-static';
}

export async function GET(req: NextRequest) {
  const version = getBuildVersion();
  const etag = `"v-${version}"`;
  const ifNoneMatch = (req.headers.get('if-none-match') || '').trim();

  if (ifNoneMatch && (ifNoneMatch === etag || ifNoneMatch.replace(/^W\//i, '').replace(/"/g, '') === `v-${version}`)) {
    return new NextResponse(null, {
      status: 304,
      headers: {
        ETag: etag,
        'Cache-Control': 'public, no-cache, must-revalidate',
      },
    });
  }

  return NextResponse.json(
    { version },
    {
      status: 200,
      headers: {
        ETag: etag,
        'Cache-Control': 'public, no-cache, must-revalidate',
      },
    }
  );
}
