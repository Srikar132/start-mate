'use client';

import {
  Card,
  CardDescription,
  CardSkeletonContainer,
  CardTitle,
  Skeleton,
} from '@/components/ui/Card';
import Link from 'next/link';

export default function Card_({
  title,
  description,
  tools,
  tags,
}: {
  title: string;
  description: string;
  tools: Array<string>;
  tags: Array<string>;
}) {
  return (
    <Link href={`/templates/${title}`}>
      <Card>
        <CardSkeletonContainer>
          <Skeleton tools={tools} />
        </CardSkeletonContainer>
        <CardTitle>{title}</CardTitle>
        <CardDescription>
          <>{description}</>
        </CardDescription>

        <div className="mt-4 flex gap-1 flex-wrap">
          {tags.map((tag: string, i) => (
            <span className="text-xs text-neutral-500">#{tag}</span>
          ))}
        </div>
      </Card>
    </Link>
  );
}
