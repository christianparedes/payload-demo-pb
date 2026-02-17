import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { StatsBlockComponent } from '@/blocks/StatsBlock/Component'
import { TestimonialBlockComponent } from '@/blocks/TestimonialBlock/Component'
import { AccordionBlockComponent } from '@/blocks/AccordionBlock/Component'
import { VideoBlockComponent } from '@/blocks/VideoBlock/Component'
import { AudienceCardsBlockComponent } from '@/blocks/AudienceCardsBlock/Component'
import { EventsListingBlockComponent } from '@/blocks/EventsListingBlock/Component'
import { ProfessionsGridBlockComponent } from '@/blocks/ProfessionsGridBlock/Component'

const blockComponents: Record<string, React.FC<any>> = {
  archive: ArchiveBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
  statsBlock: StatsBlockComponent,
  testimonialBlock: TestimonialBlockComponent,
  accordionBlock: AccordionBlockComponent,
  videoBlock: VideoBlockComponent,
  audienceCardsBlock: AudienceCardsBlockComponent,
  eventsListingBlock: EventsListingBlockComponent,
  professionsGridBlock: ProfessionsGridBlockComponent,
}

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
}> = (props) => {
  const { blocks } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType]

            if (Block) {
              return (
                <div key={index}>
                  <Block {...(block as any)} disableInnerContainer />
                </div>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
