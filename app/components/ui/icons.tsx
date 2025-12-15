import Image from 'next/image'
import {
  ChevronDown,
  Search,
  ArrowLeft,
} from 'lucide-react'

type IconProps = {
  size?: number
  className?: string
}

const PngIcon = ({
  src,
  alt,
  size = 20,
  className,
}: {
  src: string
  alt: string
  size?: number
  className?: string
}) => (
  <Image
    src={src}
    alt={alt}
    width={size}
    height={size}
    className={className}
  />
)

export const EthIcon = (props: IconProps) => (
  <PngIcon src="/icons/eth.png" alt="Ethereum" {...props} />
)

export const BnbIcon = (props: IconProps) => (
  <PngIcon src="/icons/bnb.png" alt="BNB" {...props} />
)

export const CeloIcon = (props: IconProps) => (
  <PngIcon src="/icons/celo.png" alt="Celo" {...props} />
)

export const TonIcon = (props: IconProps) => (
  <PngIcon src="/icons/ton.png" alt="TON" {...props} />
)

export const NgnIcon = (props: IconProps) => (
  <PngIcon src="/icons/ngn.png" alt="Nigerian Naira" {...props} />
)

export const MetaMaskIcon = (props: IconProps) => (
  <PngIcon src="/icons/metamask.png" alt="MetaMask" {...props} />
)

export const RainbowIcon = (props: IconProps) => (
  <PngIcon src="/icons/rainbow.png" alt="Rainbow Wallet" {...props} />
)

export const WalletConnectIcon = (props: IconProps) => (
  <PngIcon src="/icons/walletconnect.png" alt="WalletConnect" {...props} />
)

export const WalletIcon = (props: IconProps) => (
  <PngIcon src="/icons/wallet.png" alt="Wallet" {...props} />
)

export const ChevronDownIcon = ({
  size = 16,
  className,
}: IconProps) => (
  <ChevronDown size={size} className={className} />
)

export const SearchIcon = ({
  size = 16,
  className,
}: IconProps) => (
  <Search size={size} className={className} />
)

export const ArrowLeftIcon = ({
  size = 20,
  className,
}: IconProps) => (
  <ArrowLeft size={size} className={className} />
)
export { ChevronDown, ArrowLeft }

